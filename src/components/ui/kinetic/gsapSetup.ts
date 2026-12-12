"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapRegistered() {
    if (typeof window !== "undefined" && !registered) {
        gsap.registerPlugin(ScrollTrigger);
        registered = true;
    }
}

export function useFontsReady(): boolean {
    const [ready, setReady] = useState<boolean>(false);

    useEffect(() => {
        if (typeof document === "undefined") return;
        let cancelled = false;

        const fontsReadyPromise = document.fonts ? document.fonts.ready : Promise.resolve();
        fontsReadyPromise
            .then(() => {
                if (!cancelled) setReady(true);
            })
            .catch(() => {
                if (!cancelled) setReady(true);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    return ready;
}

const subscribeReducedMotion = (callback: () => void) => {
    if (typeof window === "undefined") return () => {};
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
    typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;

const getReducedMotionServerSnapshot = () => false;

export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    );
}

export { gsap, ScrollTrigger };
