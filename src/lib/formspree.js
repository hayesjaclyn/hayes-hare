/**
 * Sends a form to Formspree (https://formspree.io), which emails each
 * submission to the address on the Formspree account.
 *
 * The form ID is the part after /f/ in the Formspree endpoint. It isn't a
 * secret (it's visible in any Formspree form's page source), so it lives here
 * in code. NEXT_PUBLIC_FORMSPREE_ID, if set, overrides it (e.g. a test form).
 */
const FORMSPREE_FORM_ID = "xyewrwlw"; // Hayes & Hare "Early access" form
const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || FORMSPREE_FORM_ID;

export const formspreeReady = Boolean(FORM_ID);
/** Plain-HTML fallback target (used as a form `action` when JS is off). */
export const formspreeEndpoint = `https://formspree.io/f/${FORM_ID}`;

/**
 * @param {Record<string, string>} data  Flat key/value pairs. `_subject` sets
 *   the email subject; `email` becomes the reply-to address.
 * @returns {Promise<{ ok: boolean, error?: string }>} `error` is a short
 *   reason (Formspree's own message when it sends one) to show to the visitor.
 */
export async function sendForm(data) {
  if (!FORM_ID) {
    // Never pretend a signup was saved on the live site.
    if (process.env.NODE_ENV !== "production") {
      console.warn("NEXT_PUBLIC_FORMSPREE_ID is not set; form not sent.", data);
      return { ok: true };
    }
    console.error("NEXT_PUBLIC_FORMSPREE_ID was not set when this site was built.");
    return { ok: false, error: "The booking form isn't connected yet (code: no-form-id)." };
  }
  try {
    const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) return { ok: true };
    const body = await res.json().catch(() => ({}));
    const reason =
      body?.errors?.map((e) => e.message).join(" ") || body?.error || `status ${res.status}`;
    console.error("Formspree rejected the submission:", res.status, body);
    return { ok: false, error: `${reason} (code: ${res.status}).` };
  } catch (err) {
    console.error("Could not reach Formspree:", err);
    return { ok: false, error: "We couldn't reach the server. Check your connection (code: network)." };
  }
}
