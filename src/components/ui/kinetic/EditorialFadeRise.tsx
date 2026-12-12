"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "./gsapSetup";

interface EditorialFadeRiseProps {
    children: React.ReactNode;
    className?: string;
    triggerOnScroll?: boolean;
    active?: boolean;
    delay?: number;
    as?: "div" | "p" | "span";
}

/**
 * Group C — Supporting editorial paragraph reveal.
 * Subtle vertical rise (y: 18px -> 0, opacity: 0 -> 1, 0.75s power3.out)
 * triggered slightly after the parent heading (ScrollTrigger start: "top 88%", once: true).
 */
export default function EditorialFadeRise({
    children,
    className = "",
    triggerOnScroll = true,
    active = true,
    delay = 0.12,
    as: Tag = "div",
}: EditorialFadeRiseProps) {
    const elRef = useRef<HTMLDivElement>(null);
    const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

    useIsomorphicLayoutEffect(() => {
        ensureGsapRegistered();
        const el = elRef.current;
        if (!el) return;

        const mm = gsap.matchMedia();
        const ctx = gsap.context(() => {
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.set(el, { y: 18, opacity: 0, willChange: "transform, opacity" });

                if (triggerOnScroll) {
                    gsap.to(el, {
                        y: 0,
                        opacity: 1,
                        duration: 0.75,
                        delay,
                        ease: "power3.out",
                        clearProps: "willChange",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 88%",
                            once: true,
                        },
                    });
                } else if (active) {
                    gsap.to(el, {
                        y: 0,
                        opacity: 1,
                        duration: 0.75,
                        delay,
                        ease: "power3.out",
                        clearProps: "willChange",
                    });
                }
            });

            mm.add("(prefers-reduced-motion: reduce)", () => {
                gsap.set(el, { y: 0, opacity: 1, clearProps: "transform,opacity" });
            });
        }, elRef);

        return () => {
            ctx.revert();
            mm.revert();
        };
    }, [triggerOnScroll, active, delay]);

    return (
        <Tag ref={elRef as React.RefObject<HTMLDivElement>} className={className}>
            {children}
        </Tag>
    );
}
