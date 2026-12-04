/** The only address that can approve new accounts. */
export const OWNER_EMAIL = "rhandermann@gmail.com";

/** Already approved. These stay on the teacher list and can sign in. */
export const KEPT_ACCOUNTS = ["rhandermann@trinitykirk.com"];

export function isOwnerEmail(email: string) {
  return email.trim().toLowerCase() === OWNER_EMAIL;
}