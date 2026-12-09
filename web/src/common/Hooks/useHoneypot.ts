import { useRef, useState } from "react";

/**
 * Pairs with <HoneypotField ref={honeypotRef}/>: tracks how long the form
 * has been on screen and reads the honeypot value at submit time, both sent
 * as headers so the backend can reject bots without either check touching
 * the real payload.
 */
export function useHoneypot() {
    const [startedAt] = useState(() => Date.now());
    const honeypotRef = useRef<HTMLInputElement>(null);

    function getHeaders() {
        return {
            "x-hp-field": honeypotRef.current?.value ?? "",
            "x-form-started-at": String(startedAt),
        };
    }

    return { getHeaders, honeypotRef };
}
