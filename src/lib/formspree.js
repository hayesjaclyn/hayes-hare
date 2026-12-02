/**
 * Sends a form to Formspree (https://formspree.io), which emails each
 * submission to the address on the Formspree account.
 *
 * Set NEXT_PUBLIC_FORMSPREE_ID to the form's ID (the part after /f/ in the
 * endpoint, e.g. "xyzabcde") in .env.local for local work and in Vercel →
 * Settings → Environment Variables for the live site.
 */
const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export const formspreeReady = Boolean(FORM_ID);

/**
 * @param {Record<string, string>} data  Flat key/value pairs. `_subject` sets
 *   the email subject; `email` becomes the reply-to address.
 * @returns {Promise<boolean>} true when Formspree accepted the submission.
 */
export async function sendForm(data) {
  if (!FORM_ID) {
    // Never pretend a signup was saved on the live site.
    if (process.env.NODE_ENV !== "production") {
      console.warn("NEXT_PUBLIC_FORMSPREE_ID is not set; form not sent.", data);
      return true;
    }
    return false;
  }
  try {
    const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch {
    return false;
  }
}
