// A name browsers and password managers can't map to a profile field
// (they fill "website", "url", "phone" and the like on their own).
export const HONEYPOT_FIELD_NAME = "hp_confirm";

/**
 * Invisible field real users never see or fill in. A bot that auto-fills
 * every input it finds in the DOM fills this one too, which flags the
 * submission as non-human. Kept off-screen rather than type="hidden" —
 * simple scrapers skip hidden inputs but still find this one. The data-*
 * attributes tell password managers to leave it alone, since autofill on a
 * real user's form would otherwise fill it and get them rejected.
 */
export default function HoneypotField() {
    return (
        <input
            type="text"
            name={HONEYPOT_FIELD_NAME}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hp-field"
            data-lpignore="true"
            data-1p-ignore="true"
            data-bwignore="true"
            data-form-type="other"
        />
    );
}
