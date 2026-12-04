const SHEVA = "\u05B0";
const DAGESH = "\u05BC";
const METEG = "\u05BD";
const LONG = new Set(["\u05B5", "\u05B8", "\u05B9"]);
const SHORT = new Set(["\u05B4", "\u05B6", "\u05B7", "\u05BB", "\u05C7"]);
const HATAF = new Set(["\u05B1", "\u05B2", "\u05B3"]);
const BEGAD = new Set(["\u05D1", "\u05D2", "\u05D3", "\u05DB", "\u05E4", "\u05EA"]);

type Cluster = { letter: string; marks: string };

function clusters(word: string) {
  const out: Cluster[] = [];
  for (const char of word) {
    if (char >= "\u05D0" && char <= "\u05EA") out.push({ letter: char, marks: "" });
    else if (out.length) out[out.length - 1].marks += char;
  }
  return out;
}

function vowel(marks: string) {
  for (const char of marks) {
    if (char === SHEVA) return "sheva";
    if (LONG.has(char)) return "long";
    if (SHORT.has(char)) return "short";
    if (HATAF.has(char)) return "hataf";
  }
  if (marks.includes("\u05C1") || marks.includes("\u05C2")) return "none";
  return "none";
}

function stressed(marks: string) {
  return [...marks].some((char) => char === "\u05AB" || (char >= "\u0591" && char <= "\u05AE"));
}

/**
 * Silent sheva or vocal sheva. This is the rule the audio follows.
 *
 * A sheva is silent (it only closes a syllable; do not say “eh”) when:
 * 1. It comes after a short vowel. The short vowel and this consonant are one syllable.
 *    וַיִּשְׁכֹּן = vay-yish-kon, not vay-yi-she-khon.
 *    מִדְבָּר = mid-bar.
 * 2. It is the first of two shevas in the middle of a word. The second sheva is vocal.
 *    יִקְטְלוּ = yiq-te-lu.
 * 3. It is the last letter of the word. A final sheva is always silent.
 *    מֶלֶךְ = me-lekh. אַתְּ = at.
 * 4. Two shevas at the end of the word are both silent. Rule 2 does not apply there.
 *    That is the 2fs perfect: קָטַלְתְּ / כָּתַבְתְּ = qa-talt / ka-tavt, not ka-ta-vet.
 *
 * A sheva is vocal (a short “eh”) when:
 * 1. It is the first vowel of the word, including a prefix: בְּ, וְ, לְ, כְּ.
 * 2. It follows a long vowel that is not the stressed syllable: קָטְלוּ = qa-te-lu.
 * 3. It is under a doubled letter (dagesh forte): קִטְּלוּ.
 * 4. It is the second of two shevas, and another syllable still follows.
 *
 * Qamets hatuf is the exception that looks like a long a: in a closed, unstressed
 * syllable the qamets is “o” and the sheva is silent. חָכְמָה = khokh-mah.
 * A meteg keeps the qamets long and the sheva vocal: קָֽטְלָה = qa-te-lah.
 */
export function spokenHebrew(text: string) {
  return text
    .split(/(\s+|\u05BE)/)
    .map((part) => {
      if (!part || part === "\u05BE" || /^\s+$/.test(part)) return part;
      const parts = clusters(part);
      const drop = parts.map(() => false);
      parts.forEach((part, index) => {
        if (!part.marks.includes(SHEVA)) return;
        const prev = parts[index - 1];
        let vocal = index === 0;
        if (prev?.marks.includes(SHEVA)) vocal = true;
        if (prev && vowel(prev.marks) === "none" && index !== 0) vocal = true;
        const prevVowel = prev ? vowel(prev.marks) : "none";
        const forte = part.marks.includes(DAGESH) && (!BEGAD.has(part.letter) || prevVowel === "long" || prevVowel === "short" || prevVowel === "hataf");
        if (forte) vocal = true;
        else if (prev && (prevVowel === "long" || prev.marks.includes(METEG)) && !stressed(prev.marks)) vocal = true;
        else if (prev && (prevVowel === "short" || prevVowel === "hataf")) vocal = false;
        if (prev && stressed(prev.marks)) vocal = false;
        if (prev?.letter === "\u05D5" && prev.marks.includes("\u05B7") && index === 1) vocal = true;
        // קָטְלָה / יָסְפָה / חָכְמָה: qamets hatuf and a silent sheva, not a long a plus a vowel.
        // Skip י so הָיְתָה stays ha-ye-tah.
        const next = parts[index + 1];
        const after = parts[index + 2];
        if (
          prev &&
          prev.marks.includes("\u05B8") &&
          !prev.marks.includes(METEG) &&
          !stressed(prev.marks) &&
          part.letter !== "\u05D9" &&
          next?.marks.includes("\u05B8") &&
          after?.letter === "\u05D4" &&
          vowel(after.marks) === "none" &&
          index + 2 === parts.length - 1
        ) {
          vocal = false;
          prev.marks = prev.marks.replaceAll("\u05B8", "\u05B9");
        }
        if (index === parts.length - 1 && index !== 0) vocal = false;
        drop[index] = !vocal;
      });
      // Two shevas in a row: the first is silent. The second is vocal only if a
      // syllable still follows. At the end of the word both are silent (2fs).
      for (let index = 0; index < parts.length - 1; index += 1) {
        if (parts[index].marks.includes(SHEVA) && parts[index + 1].marks.includes(SHEVA)) {
          drop[index] = true;
          drop[index + 1] = index + 1 === parts.length - 1;
        }
      }
      parts.forEach((part, index) => {
        if (!part.marks.includes(SHEVA)) return;
        const rest = parts.slice(index + 1).map((item) => item.letter + item.marks).join("");
        if (index !== 0 && (index === parts.length - 1 || rest.startsWith("\u05E0\u05B8\u05D4"))) drop[index] = true;
      });
      return parts.map((part, index) => part.letter + (drop[index] ? part.marks.replaceAll(SHEVA, "") : part.marks)).join("");
    })
    .join("");
}

export function speakable(text: string) {
  if (!text || text.includes("\u25CC")) return false;
  return (text.match(/[\u05D0-\u05EA]/g)?.length ?? 0) >= 2;
}

export function hebrewClip(text: string) {
  let hash = 2166136261;
  for (const char of text) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  return `/vocab/audio/say/${(hash >>> 0).toString(16)}.mp3`;
}

/** Final kaf sheva is silent, so a clip made before the mark was added still matches. */
function withoutFinalKafSheva(text: string) {
  let out = "";
  for (const char of text) {
    if (char === "\u05B0" && out.endsWith("\u05DA")) continue;
    out += char;
  }
  return out;
}

export function playHebrew(audio: HTMLAudioElement | null, text: string, onDone?: () => void) {
  if (!audio || !speakable(text)) {
    onDone?.();
    return;
  }
  const backupText = withoutFinalKafSheva(text);
  const src = `${hebrewClip(text)}?v=4`;
  const backup = backupText === text ? "" : `${hebrewClip(backupText)}?v=4`;
  audio.onended = null;
  audio.onerror = null;
  if (!audio.src.endsWith(src)) audio.src = src;
  try {
    if (audio.readyState >= 1) audio.currentTime = 0;
  } catch {
    /* a new clip may not be seekable yet */
  }
  const finish = () => onDone?.();
  audio.onerror = () => {
    if (backup && !audio.src.endsWith(backup)) {
      audio.src = backup;
      void audio.play().catch(finish);
      return;
    }
    finish();
  };
  if (onDone) audio.onended = finish;
  void audio.play().catch(finish);
}

/** Wait until the clip finishes, then pause so the answer is not cut off. */
export function afterClip(audio: HTMLAudioElement | null, run: () => void, pause = 1000) {
  let timer = 0;
  let cancelled = false;
  const detach = () => {
    audio?.removeEventListener("ended", hold);
    audio?.removeEventListener("error", hold);
  };
  const hold = () => {
    detach();
    timer = window.setTimeout(() => {
      if (!cancelled) run();
    }, pause);
  };
  const cancel = () => {
    cancelled = true;
    window.clearTimeout(timer);
    detach();
  };
  if (audio && !audio.paused && !audio.ended) {
    audio.addEventListener("ended", hold);
    audio.addEventListener("error", hold);
  } else {
    hold();
  }
  return cancel;
}