/**
 * Live-preview sign-in popup — server-only (NEVER import from the client).
 *
 * The sandbox preview runs the app in a partitioned iframe, so OAuth must happen
 * in a top-level popup (first-party cookies). This handler is the ENTIRE popup
 * document — no React shell:
 *
 *   Phase 1 (`?providerId=…`): start OAuth server-side and 302 straight to the
 *     broker / upstream login page. The popup never paints the app.
 *   Phase 2 (`?done=1`): after the broker round-trip, emit a tiny HTML page that
 *     posts the session token to the opener and closes. No SPA hydrate, no
 *     server-fn round-trip.
 *
 * Wired automatically by the Vite `authPopupPlugin` in `vite.config.ts` during
 * `npm run dev` (live preview). Do NOT create `src/routes/auth/popup.tsx` — a
 * React route here paints the full app shell in the popup. The opener lives in
 * `client.ts` (`signIn` → `openSignInPopup`).
 */
import { auth, SESSION_TOKEN_COOKIE } from "./server";

/** Message shape the popup posts to the opener (must match `client.ts`). */
type PopupMessage = {
  source: "grok-auth-popup";
  token: string | null;
  error?: string;
};

function isPopupDone(url: URL): boolean {
  return (
    url.searchParams.get("done") === "1" ||
    url.pathname === "/auth/popup/done" ||
    url.pathname.startsWith("/auth/popup/done/")
  );
}

function providerFromPopupUrl(url: URL): string {
  const query = url.searchParams.get("providerId")?.trim();
  if (query) return query;
  const match = url.pathname.match(/^\/auth\/popup\/([^/]+)$/);
  if (!match) return "";
  try {
    const segment = decodeURIComponent(match[1]);
    return segment === "done" ? "" : segment;
  } catch {
    return "";
  }
}

/**
 * Handle `GET /auth/popup`. Invoked by the Vite `authPopupPlugin` (dev / live
 * preview). Do not re-export this from a React route file.
 */
export async function handleAuthPopupRequest(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const done = isPopupDone(url);

  if (done) {
    const errored = url.searchParams.has("error") || url.pathname.endsWith("/error");
    const token = errored ? null : readCookie(request, SESSION_TOKEN_COOKIE);
    const message: PopupMessage = {
      source: "grok-auth-popup",
      token,
      ...(errored ? { error: url.searchParams.get("error") ?? "sign_in_failed" } : {}),
    };
    return new Response(completionHtml(message), {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        // Never cache a page that embeds a session token.
        "cache-control": "no-store",
      },
    });
  }

  const providerId = providerFromPopupUrl(url);
  if (!providerId) {
    return new Response("Missing providerId", {
      status: 400,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  // Stay first-party for the callback so the session cookie lands in THIS popup.
  // The provider and the "done" flag live in the path. The preview shell has
  // been dropping ?query on the popup, which is what showed "Missing providerId".
  const back = `${url.origin}/auth/popup/done`;
  try {
    const apiRes = await auth.api.signInWithOAuth2({
      body: {
        providerId,
        callbackURL: back,
        errorCallbackURL: `${url.origin}/auth/popup/done/error`,
      },
      // Forward the preview host so Better Auth derives the correct baseURL /
      // redirect_uri for the dynamic `*.grok-sandbox.com` origin.
      headers: request.headers,
      asResponse: true,
    });

    if (!apiRes.ok) {
      const detail = await apiRes.text().catch(() => "");
      return completionResponse({
        source: "grok-auth-popup",
        token: null,
        error: detail || `oauth_init_failed_${apiRes.status}`,
      });
    }

    const body = (await apiRes.json().catch(() => null)) as {
      url?: string;
    } | null;
    const location = body?.url;
    if (!location) {
      return completionResponse({
        source: "grok-auth-popup",
        token: null,
        error: "oauth_init_missing_url",
      });
    }

    // 302 to the broker (which headlessly forwards to Google/X). Forward any
    // Set-Cookie (OAuth state / PKCE) so the callback can complete in this popup.
    const headers = new Headers({ location, "cache-control": "no-store" });
    for (const cookie of apiRes.headers.getSetCookie()) {
      headers.append("set-cookie", cookie);
    }
    return new Response(null, { status: 302, headers });
  } catch (err) {
    const message = err instanceof Error ? err.message : "oauth_init_threw";
    return completionResponse({
      source: "grok-auth-popup",
      token: null,
      error: message,
    });
  }
}

function completionResponse(message: PopupMessage): Response {
  return new Response(completionHtml(message), {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

/**
 * OAuth callback for the live-preview popup. Handled in the Vite plugin, not
 * the TanStack route: that route drops Set-Cookie on the 302 back to
 * `/auth/popup`, so the completion page never sees a session. The token is
 * also parked in the redirect hash, which the page can read even if the
 * browser refuses the cookie.
 */
export async function handleAuthCallbackRequest(request: Request): Promise<Response> {
  const response = await auth.handler(request);
  const cookies = typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];
  const token = sessionTokenFromSetCookie(cookies);
  const location = response.headers.get("location");
  if (!token || !location || !location.includes("/auth/popup") || response.status < 300 || response.status >= 400) {
    if (!token && location?.includes("/auth/popup")) {
      console.warn(
        "[auth] Google callback returned no session cookie",
        cookies.map((cookie) => cookie.split("=", 1)[0]),
      );
    }
    return response;
  }
  const url = new URL(location, request.url);
  url.hash = `t=${encodeURIComponent(token)}`;
  const headers = new Headers();
  response.headers.forEach((value, key) => {
    if (key.toLowerCase() === "set-cookie") return;
    headers.set(key, value);
  });
  for (const cookie of cookies) headers.append("set-cookie", cookie);
  headers.set("location", url.toString());
  return new Response(null, { status: response.status, headers });
}

function sessionTokenFromSetCookie(cookies: string[]): string | null {
  for (const cookie of cookies) {
    const pair = (cookie.split(";")[0] ?? "").trim();
    const eq = pair.indexOf("=");
    if (eq <= 0) continue;
    if (!pair.slice(0, eq).endsWith("session_token")) continue;
    const raw = pair.slice(eq + 1);
    if (!raw) continue;
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }
  return null;
}

/** Minimal HTML: postMessage the token to the opener and close. No React. */
function completionHtml(message: PopupMessage): string {
  // JSON is safe inside a <script type="application/json"> block; the inline
  // script only reads it. Avoids escaping pitfalls of embedding in JS source.
  const payload = JSON.stringify(message).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Signing in…</title>
<style>
  html,body{margin:0;min-height:100%;background:#0b0b0c;color:#a1a1aa;
    font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
  main{min-height:100vh;display:grid;place-items:center;padding:1.5rem;text-align:center}
</style>
</head>
<body>
<main><p>Signing you in…</p></main>
<script type="application/json" id="grok-auth-popup-msg">${payload}</script>
<script>
(function () {
  var el = document.getElementById("grok-auth-popup-msg");
  var msg = { source: "grok-auth-popup", token: null };
  try { if (el && el.textContent) msg = JSON.parse(el.textContent); } catch (e) {}
  try {
    var hash = window.location.hash || "";
    if (!msg.token && hash.indexOf("#t=") === 0) msg.token = decodeURIComponent(hash.slice(3));
  } catch (e) {}
  try {
    if (window.opener) window.opener.postMessage(msg, window.location.origin);
  } catch (e) {}
  try {
    localStorage.setItem("ktuv-auth-handoff", JSON.stringify({ token: msg.token || null, error: msg.error || null, at: Date.now() }));
  } catch (e) {}
  try {
    var channel = new BroadcastChannel("ktuv-auth");
    channel.postMessage(msg);
    channel.close();
  } catch (e) {}
  setTimeout(function () { try { window.close(); } catch (e) {} }, 200);
})();
</script>
</body>
</html>`;
}

/** Read a single cookie value from the request (handles `=` inside values). */
function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    if (trimmed.slice(0, eq) !== name) continue;
    const raw = trimmed.slice(eq + 1);
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }
  return null;
}
