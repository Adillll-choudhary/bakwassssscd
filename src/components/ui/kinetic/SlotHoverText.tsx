"use client";

import React from "react";

interface SlotHoverTextProps {
    children: string;
    className?: string;
    cloneClassName?: string;
}

/**
 * Group A — Slot-machine vertical text swap on parent/self hover or focus-visible.
 * Uses CSS transforms (0.45s cubic-bezier(0.16, 1, 0.3, 1)) inside an overflow-hidden
 * 1.15em clip box with aria-hidden duplicate layer for screen-reader safety and 0 CLS.
 */
export default function SlotHoverText({
    children,
    className = "",
    cloneClassName = "",
}: SlotHoverTextProps) {
    return (
        <span className={`slot-wrap ${className}`}>
            <span className="slot-line slot-line-primary">{children}</span>
            <span
                aria-hidden="true"
                className={`slot-line slot-line-clone ${cloneClassName}`}
            >
                {children}
            </span>
        </span>
    );
}
