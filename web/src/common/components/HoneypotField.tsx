import type { Ref } from "react";

// A name browsers and password managers can't map to a profile field
// (they fill "website", "url", "phone" and the like on their own).
export const HONEYPOT_FIELD_NAME = "hp_confirm";

/**
 * Invisible field real users never see or fill in. A bot that auto-fills
 * every input it finds in the DOM fills this one too, which flags the
 * submission as non-human. Kept off-screen rather than type="hidden" —
 * simple scrapers skip hidden inputs but still find this one.
 *
 * The form attribute points at no real form, so the input belongs to no
 * form: browser autofill works per form and was filling this field for
 * real users, getting them rejected. Its value is read through the ref.
 */
export default function HoneypotField({ ref }: { ref: Ref<HTMLInputElement> }) {
    return (
        <input
            ref={ref}
            type="text"
            name={HONEYPOT_FIELD_NAME}
            form="honeypot-detached"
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
