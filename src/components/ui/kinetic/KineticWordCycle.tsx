"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, useFontsReady, usePrefersReducedMotion } from "./gsapSetup";

interface KineticWordCycleProps {
    words: string[];
    intervalMs?: number;
    className?: string;
    wordClassName?: string;
}

/**
 * Group E — Inline rotating descriptor switcher.
 * Cycles words vertically inside an overflow-hidden inline-block container
 * with smooth width interpolation (0.4s cubic-bezier(0.16, 1, 0.3, 1)) and zero vertical CLS.
 */
export default function KineticWordCycle({
    words,
    intervalMs = 2400,
    className = "",
    wordClassName = "",
}: KineticWordCycleProps) {
    const [activeIdx, setActiveIdx] = useState(0);
    const [widths, setWidths] = useState<number[]>([]);
    const measureRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const activeWordRef = useRef<HTMLSpanElement>(null);
    const fontsReady = useFontsReady();
    const reducedMotion = usePrefersReducedMotion();

    // Measure every word once fonts are loaded so container width interpolates smoothly with zero jump
    useEffect(() => {
        if (!fontsReady) return;

        const measureAll = () => {
            const nextWidths = words.map((_, i) => {
                const el = measureRefs.current[i];
                return el ? Math.ceil(el.getBoundingClientRect().width) + 8 : 0;
            });
            setWidths(nextWidths);
        };

        const rafId = requestAnimationFrame(measureAll);
        window.addEventListener("resize", measureAll);
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", measureAll);
        };
    }, [fontsReady, words]);

    useEffect(() => {
        if (reducedMotion || words.length <= 1) return;
        const id = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % words.length);
        }, intervalMs);
        return () => clearInterval(id);
    }, [reducedMotion, words.length, intervalMs]);

    const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

    useIsomorphicLayoutEffect(() => {
        const el = activeWordRef.current;
        if (!el || reducedMotion) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                el,
                { yPercent: 100, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 0.55, ease: "power4.out" }
            );
        });

        return () => ctx.revert();
    }, [activeIdx, reducedMotion]);

    const currentWidth = widths[activeIdx];

    return (
        <span
            className={`kinetic-word-wrap relative inline-block overflow-hidden align-bottom ${className}`}
            style={{
                height: "1.22em",
                lineHeight: "1.22em",
                width: currentWidth ? `${currentWidth}px` : "auto",
                transition: "width 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
        >
            {/* Off-flow hidden measurement spans */}
            <span
                aria-hidden="true"
                className="pointer-events-none select-none invisible fixed -top-[9999px] -left-[9999px] whitespace-nowrap"
            >
                {words.map((word, idx) => (
                    <span
                        key={word}
                        ref={(el) => {
                            measureRefs.current[idx] = el;
                        }}
                        className={`inline-block px-3 ${wordClassName}`}
                    >
                        {word}
                    </span>
                ))}
            </span>

            <span
                ref={activeWordRef}
                key={words[activeIdx]}
                className={`inline-block px-3 whitespace-nowrap will-change-transform ${wordClassName}`}
            >
                {words[activeIdx]}
            </span>
        </span>
    );
}
