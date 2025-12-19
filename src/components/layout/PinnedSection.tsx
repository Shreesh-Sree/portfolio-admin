"use client";

import { ReactNode, useRef, useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface PinnedSectionProps {
    children: ReactNode;
    /** Content that scrolls while section is pinned */
    scrollContent?: ReactNode;
    /** Duration of pin in viewport heights (e.g., 1 = 100vh) */
    pinDuration?: number;
    /** Additional className for outer wrapper */
    className?: string;
    /** Additional className for pinned content */
    pinnedClassName?: string;
    /** Start position offset */
    startOffset?: string;
    /** End position offset */
    endOffset?: string;
}

/**
 * PinnedSection - Section that pins while content scrolls through
 * Uses GSAP ScrollTrigger for precise control
 */
export function PinnedSection({
    children,
    scrollContent,
    pinDuration = 1,
    className = "",
    pinnedClassName = "",
    startOffset = "top top",
    endOffset,
}: PinnedSectionProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const pinnedRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted || reducedMotion || !wrapperRef.current || !pinnedRef.current) {
            return;
        }

        const wrapper = wrapperRef.current;
        const pinned = pinnedRef.current;

        // Calculate end position
        const end = endOffset || `+=${pinDuration * 100}%`;

        // Create ScrollTrigger
        const trigger = ScrollTrigger.create({
            trigger: wrapper,
            start: startOffset,
            end: end,
            pin: pinned,
            pinSpacing: true,
            anticipatePin: 1,
        });

        return () => {
            trigger.kill();
        };
    }, [mounted, reducedMotion, pinDuration, startOffset, endOffset]);

    // If reduced motion, render without pinning
    if (reducedMotion) {
        return (
            <div className={className}>
                {children}
                {scrollContent}
            </div>
        );
    }

    return (
        <div ref={wrapperRef} className={`pinned-wrapper ${className}`}>
            <div ref={pinnedRef} className={pinnedClassName}>
                {children}
            </div>
            {scrollContent && (
                <div className="relative">
                    {scrollContent}
                </div>
            )}
        </div>
    );
}
