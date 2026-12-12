"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ensureGsapRegistered, gsap, useFontsReady } from "./gsapSetup";

interface MaskedLineRevealProps {
    children: React.ReactNode;
    className?: string;
    /** Set false for above-the-fold hero headings triggered on mount/preloader completion */
    triggerOnScroll?: boolean;
    /** Controls mount-based reveal timing (defaults true; pass hasPreloaded for Hero) */
    active?: boolean;
    /** Animation delay in seconds (defaults 0.1 for hero, 0 for scroll) */
    delay?: number;
    /** Override automatic word-to-line measurement when children already define explicit lines */
    autoSplit?: boolean;
    /** Optional tag wrapper when wrapping headings directly */
    as?: "div" | "h1" | "h2" | "h3" | "p";
}

/**
 * Group B — Ashley Brooke style masked line-by-line baseline reveal.
 * Waits for document.fonts.ready, supports responsive ResizeObserver line splitting (200ms debounce)
 * for prose/string headlines, and animates yPercent 105 -> 0 + rotate 1.5 -> 0 via GSAP power4.out.
 */
export default function MaskedLineReveal({
    children,
    className = "",
    triggerOnScroll = true,
    active = true,
    delay,
    autoSplit,
    as: Tag = "div",
}: MaskedLineRevealProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const measureRef = useRef<HTMLSpanElement>(null);
    const fontsReady = useFontsReady();

    const isPlainSingleString = typeof children === "string" && !children.includes("\n");
    const shouldAutoSplit = autoSplit ?? isPlainSingleString;
    const textContent = isPlainSingleString ? (children as string) : "";

    const [splitLines, setSplitLines] = useState<string[] | null>(null);

    // Measure actual visual line breaks dynamically after fonts finish loading
    useEffect(() => {
        if (!shouldAutoSplit || !fontsReady || !containerRef.current || !measureRef.current) {
            return;
        }

        let debounceTimer: ReturnType<typeof setTimeout> | null = null;
        let cancelled = false;

        const computeLines = () => {
            if (cancelled || !measureRef.current) return;
            const wordEls = Array.from(measureRef.current.querySelectorAll<HTMLElement>("[data-word]"));
            if (wordEls.length === 0) return;

            const lines: string[] = [];
            let currentTop: number | null = null;
            let currentLine: string[] = [];

            for (const el of wordEls) {
                const top = Math.round(el.offsetTop);
                const word = el.dataset.word ?? "";
                if (currentTop === null || Math.abs(top - currentTop) <= 3) {
                    currentTop = currentTop ?? top;
                    currentLine.push(word);
                } else {
                    if (currentLine.length > 0) lines.push(currentLine.join(" "));
                    currentTop = top;
                    currentLine = [word];
                }
            }
            if (currentLine.length > 0) {
                lines.push(currentLine.join(" "));
            }

            if (lines.length > 0) {
                setSplitLines((prev) => {
                    if (prev && prev.length === lines.length && prev.every((l, idx) => l === lines[idx])) {
                        return prev;
                    }
                    return lines;
                });
            }
        };

        // Wait one animation frame after fontsReady so layout rects are settled
        const rafId = requestAnimationFrame(computeLines);

        const ro = new ResizeObserver(() => {
            if (debounceTimer) clearTimeout(debounceTimer);
            debounceTimer = setTimeout(computeLines, 200);
        });
        ro.observe(containerRef.current);

        return () => {
            cancelled = true;
            cancelAnimationFrame(rafId);
            if (debounceTimer) clearTimeout(debounceTimer);
            ro.disconnect();
        };
    }, [shouldAutoSplit, fontsReady, textContent]);

    const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

    // GSAP Reveal Lifecycle
    useIsomorphicLayoutEffect(() => {
        ensureGsapRegistered();
        const container = containerRef.current;
        if (!container) return;

        // If auto-splitting is enabled, wait until splitLines are measured so animation runs once cleanly
        if (shouldAutoSplit && !splitLines) return;

        const inners = container.querySelectorAll<HTMLElement>(".line-inner");
        if (inners.length === 0) return;

        const resolvedDelay = delay ?? (triggerOnScroll ? 0 : 0.1);
        const mm = gsap.matchMedia();

        const ctx = gsap.context(() => {
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                if (triggerOnScroll) {
                    gsap.set(inners, { yPercent: 105, rotate: 1.5, transformOrigin: "left bottom" });
                    gsap.to(inners, {
                        yPercent: 0,
                        rotate: 0,
                        duration: 0.9,
                        ease: "power4.out",
                        stagger: 0.08,
                        delay: resolvedDelay,
                        scrollTrigger: {
                            trigger: container,
                            start: "top 85%",
                            once: true,
                        },
                    });
                } else {
                    gsap.set(inners, { yPercent: 105, rotate: 1.5, transformOrigin: "left bottom" });
                    if (active) {
                        gsap.to(inners, {
                            yPercent: 0,
                            rotate: 0,
                            duration: 0.9,
                            ease: "power4.out",
                            stagger: 0.08,
                            delay: resolvedDelay,
                        });
                    }
                }
            });

            mm.add("(prefers-reduced-motion: reduce)", () => {
                gsap.set(inners, { yPercent: 0, rotate: 0, clearProps: "transform" });
            });
        }, containerRef);

        return () => {
            ctx.revert();
            mm.revert();
        };
    }, [triggerOnScroll, active, delay, shouldAutoSplit, splitLines]);

    const renderExplicitLines = (node: React.ReactNode): React.ReactNode => {
        if (typeof node === "string") {
            const parts = node.split("\n");
            return parts.map((part, idx) => (
                <span key={idx} className="line-mask">
                    <span className="line-inner">{part === "" ? "\u00A0" : part}</span>
                </span>
            ));
        }

        return (
            <span className="line-mask">
                <span className="line-inner">{node}</span>
            </span>
        );
    };

    const words = shouldAutoSplit ? textContent.trim().split(/\s+/) : [];

    return (
        <Tag
            ref={containerRef as React.RefObject<HTMLDivElement>}
            className={`relative ${className}`}
        >
            {/* Hidden exact-width measurement probe for responsive line splitting (zero CLS) */}
            {shouldAutoSplit && (
                <span
                    ref={measureRef}
                    aria-hidden="true"
                    className="pointer-events-none select-none invisible absolute inset-x-0 top-0 block"
                >
                    {words.map((word, idx) => (
                        <React.Fragment key={idx}>
                            <span data-word={word} className="inline-block">
                                {word}
                            </span>
                            {idx < words.length - 1 ? " " : ""}
                        </React.Fragment>
                    ))}
                </span>
            )}

            {shouldAutoSplit ? (
                splitLines ? (
                    splitLines.map((line, i) => (
                        <span key={`${i}-${line}`} className="line-mask">
                            <span className="line-inner">{line}</span>
                        </span>
                    ))
                ) : (
                    <span className="line-mask">
                        <span className="line-inner">{children}</span>
                    </span>
                )
            ) : (
                React.Children.map(children, (child, index) => (
                    <React.Fragment key={index}>{renderExplicitLines(child)}</React.Fragment>
                ))
            )}
        </Tag>
    );
}
