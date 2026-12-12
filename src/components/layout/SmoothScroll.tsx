"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;
        if (window.innerWidth < 768) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => 1 - Math.pow(1 - t, 4),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1.0,
            touchMultiplier: 1.8,
            infinite: false,
        });

        lenisRef.current = lenis;
        (window as unknown as { __lenis: Lenis | null }).__lenis = lenis;

        lenis.on("scroll", ScrollTrigger.update);

        const onTick = (time: number) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(onTick);
            lenis.off("scroll", ScrollTrigger.update);
            lenis.destroy();
            (window as unknown as { __lenis: Lenis | null }).__lenis = null;
        };
    }, []);

    return <>{children}</>;
}
