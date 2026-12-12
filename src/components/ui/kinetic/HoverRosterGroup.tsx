"use client";

import React, { createContext, useContext, useState } from "react";
import { usePrefersReducedMotion } from "./gsapSetup";

interface HoverRosterContextValue {
    activeId: string | number | null;
    setActiveId: (id: string | number | null) => void;
    prefersReducedMotion: boolean;
}

const HoverRosterContext = createContext<HoverRosterContextValue>({
    activeId: null,
    setActiveId: () => {},
    prefersReducedMotion: false,
});

const RosterItemContext = createContext<{ isActive: boolean; isDimmed: boolean }>({
    isActive: false,
    isDimmed: false,
});

interface HoverRosterGroupProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * Group D — Interactive roster container.
 * Hovering or focusing any child row smoothly dims sibling rows to opacity: 0.25
 * and triggers row title translation & masked detail reveals.
 */
export function HoverRosterGroup({ children, className = "" }: HoverRosterGroupProps) {
    const [activeId, setActiveId] = useState<string | number | null>(null);
    const prefersReducedMotion = usePrefersReducedMotion();

    return (
        <HoverRosterContext.Provider value={{ activeId, setActiveId, prefersReducedMotion }}>
            <div
                className={className}
                onMouseLeave={() => setActiveId(null)}
                onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setActiveId(null);
                    }
                }}
            >
                {children}
            </div>
        </HoverRosterContext.Provider>
    );
}

interface HoverRosterItemProps {
    id: string | number;
    children: React.ReactNode;
    className?: string;
}

export function HoverRosterItem({ id, children, className = "" }: HoverRosterItemProps) {
    const { activeId, setActiveId } = useContext(HoverRosterContext);
    const isActive = activeId === id;
    const isDimmed = activeId !== null && !isActive;

    return (
        <RosterItemContext.Provider value={{ isActive, isDimmed }}>
            <div
                onMouseEnter={() => setActiveId(id)}
                onFocus={() => setActiveId(id)}
                style={{ opacity: isDimmed ? 0.25 : 1 }}
                className={`hover-roster-row ${className}`}
            >
                {children}
            </div>
        </RosterItemContext.Provider>
    );
}

interface HoverRosterTitleProps {
    children: React.ReactNode;
    className?: string;
    shiftPx?: number;
}

export function HoverRosterTitle({
    children,
    className = "",
    shiftPx = 12,
}: HoverRosterTitleProps) {
    const { isActive } = useContext(RosterItemContext);
    const { prefersReducedMotion } = useContext(HoverRosterContext);

    return (
        <span
            style={{
                transform: !prefersReducedMotion && isActive ? `translateX(${shiftPx}px)` : "translateX(0px)",
            }}
            className={`hover-roster-title inline-block ${className}`}
        >
            {children}
        </span>
    );
}

interface HoverRosterDetailProps {
    children: React.ReactNode;
    className?: string;
    /** Set true when detail is only shown on hover; false keeps existing visible copy permanently visible while adding masked upward reveal on hover */
    revealOnHover?: boolean;
}

export function HoverRosterDetail({
    children,
    className = "",
    revealOnHover = false,
}: HoverRosterDetailProps) {
    const { isActive } = useContext(RosterItemContext);
    const { prefersReducedMotion } = useContext(HoverRosterContext);

    const hiddenTranslate = revealOnHover
        ? isActive || prefersReducedMotion
            ? "translateY(0%)"
            : "translateY(100%)"
        : "translateY(0%)";

    return (
        <span className={`hover-roster-detail-mask block ${className}`}>
            <span
                style={{
                    transform: hiddenTranslate,
                    opacity: revealOnHover ? (isActive || prefersReducedMotion ? 1 : 0) : 1,
                }}
                className="hover-roster-detail-inner block"
            >
                {children}
            </span>
        </span>
    );
}

export function useRosterItemState() {
    return useContext(RosterItemContext);
}
