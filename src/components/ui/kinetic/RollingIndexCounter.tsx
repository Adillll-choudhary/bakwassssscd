"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import { ensureGsapRegistered, gsap } from "./gsapSetup";

interface RollingIndexCounterProps {
    value: string | number;
    className?: string;
    delay?: number;
}

function buildDigitStrip(digit: number): string[] {
    if (digit === 0) {
        return ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
    }
    return Array.from({ length: digit + 1 }, (_, i) => String(i));
}

/**
 * Group E — Mechanical odometer section index counter.
 * Renders each numeric digit inside an overflow-hidden 1em column that rolls
 * vertically (0 through target digit, 0.9s power4.out) on ScrollTrigger enter.
 */
export default function RollingIndexCounter({
    value,
    className = "",
    delay = 0,
}: RollingIndexCounterProps) {
    const containerRef = useRef<HTMLSpanElement>(null);
    const strValue = String(value);
    const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

    useIsomorphicLayoutEffect(() => {
        ensureGsapRegistered();
        const container = containerRef.current;
        if (!container) return;

        const reels = Array.from(container.querySelectorAll<HTMLElement>("[data-reel-steps]"));
        if (reels.length === 0) return;

        const mm = gsap.matchMedia();
        const ctx = gsap.context(() => {
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                reels.forEach((reel) => gsap.set(reel, { yPercent: 0 }));

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: container,
                        start: "top 85%",
                        once: true,
                    },
                });

                reels.forEach((reel, idx) => {
                    const steps = Number(reel.dataset.reelSteps || "1");
                    const targetY = -((steps - 1) / steps) * 100;
                    tl.to(
                        reel,
                        {
                            yPercent: targetY,
                            duration: 0.9,
                            ease: "power4.out",
                        },
                        delay + idx * 0.06
                    );
                });
            });

            mm.add("(prefers-reduced-motion: reduce)", () => {
                reels.forEach((reel) => {
                    const steps = Number(reel.dataset.reelSteps || "1");
                    const targetY = -((steps - 1) / steps) * 100;
                    gsap.set(reel, { yPercent: targetY });
                });
            });
        }, containerRef);

        return () => {
            ctx.revert();
            mm.revert();
        };
    }, [strValue, delay]);

    return (
        <span
            ref={containerRef}
            aria-label={strValue}
            className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
        >
            {strValue.split("").map((char, index) => {
                const isDigit = /^[0-9]$/.test(char);
                if (!isDigit) {
                    return (
                        <span
                            key={`${index}-${char}`}
                            aria-hidden="true"
                            className="inline-block leading-none"
                        >
                            {char}
                        </span>
                    );
                }

                const digit = Number(char);
                const strip = buildDigitStrip(digit);

                return (
                    <span
                        key={`${index}-${char}`}
                        aria-hidden="true"
                        className="inline-block overflow-hidden align-bottom"
                        style={{ height: "1em", lineHeight: "1em" }}
                    >
                        <span
                            data-reel-steps={strip.length}
                            className="block will-change-transform"
                        >
                            {strip.map((d, stepIdx) => (
                                <span
                                    key={stepIdx}
                                    className="block text-center"
                                    style={{ height: "1em", lineHeight: "1em" }}
                                >
                                    {d}
                                </span>
                            ))}
                        </span>
                    </span>
                );
            })}
        </span>
    );
}
