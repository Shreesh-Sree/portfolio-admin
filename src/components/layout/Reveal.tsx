"use client";

import { ReactNode, useRef, useEffect, useState } from "react";
import { motion, useInView, Variants, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "../../lib/motion/ReducedMotionContext";
import { EASING, DURATION } from "../../lib/motion/config";

type RevealMode = "slide" | "fade" | "scale" | "stagger";
type RevealDirection = "up" | "down" | "left" | "right";

interface RevealProps {
    children: ReactNode;
    /** Animation mode */
    mode?: RevealMode;
    /** Direction for slide animations */
    direction?: RevealDirection;
    /** Delay before animation starts */
    delay?: number;
    /** Animation duration */
    duration?: number;
    /** Viewport threshold (0-1) for trigger */
    threshold?: number;
    /** Only animate once */
    once?: boolean;
    /** Additional className */
    className?: string;
    /** Whether to show immediately (useful for conditional reveals) */
    show?: boolean;
}

/**
 * Reveal - Scroll-triggered reveal animations
 * Multiple modes with configurable directions and timing
 */
export function Reveal({
    children,
    mode = "slide",
    direction = "up",
    delay = 0,
    duration = DURATION.slow,
    threshold = 0.2,
    once = true,
    className = "",
    show,
}: RevealProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const isInView = useInView(containerRef, {
        once,
        margin: `-${threshold * 100}% 0px` as any,
    });

    // Use show prop if provided, otherwise use viewport detection
    const shouldShow = show !== undefined ? show : isInView;

    // Get initial offset based on direction
    const getOffset = (): { x: number; y: number } => {
        switch (direction) {
            case "up":
                return { x: 0, y: 40 };
            case "down":
                return { x: 0, y: -40 };
            case "left":
                return { x: 40, y: 0 };
            case "right":
                return { x: -40, y: 0 };
            default:
                return { x: 0, y: 40 };
        }
    };

    // Animation variants based on mode
    const getVariants = (): Variants => {
        const offset = getOffset();

        switch (mode) {
            case "fade":
                return {
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            duration,
                            delay,
                            ease: EASING.outExpo,
                        },
                    },
                };
            case "slide":
                return {
                    hidden: {
                        opacity: 0,
                        x: offset.x,
                        y: offset.y,
                    },
                    visible: {
                        opacity: 1,
                        x: 0,
                        y: 0,
                        transition: {
                            duration,
                            delay,
                            ease: EASING.outExpo,
                        },
                    },
                };
            case "scale":
                return {
                    hidden: {
                        opacity: 0,
                        scale: 0.9,
                    },
                    visible: {
                        opacity: 1,
                        scale: 1,
                        transition: {
                            duration,
                            delay,
                            ease: EASING.outExpo,
                        },
                    },
                };
            case "stagger":
                return {
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.08,
                            delayChildren: delay,
                        },
                    },
                };
            default:
                return {
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 },
                };
        }
    };

    // HYDRATION FIX: Always render motion.div for consistent SSR/CSR output
    // When reducedMotion, we simply skip the animation by always showing "visible" state
    const animateState = reducedMotion ? "visible" : (shouldShow ? "visible" : "hidden");

    return (
        <motion.div
            ref={containerRef}
            className={className}
            initial={reducedMotion ? "visible" : "hidden"}
            animate={animateState}
            variants={reducedMotion ? undefined : getVariants()}
        >
            {children}
        </motion.div>
    );
}

// Stagger item for use inside Reveal with mode="stagger"
interface StaggerItemProps {
    children: ReactNode;
    className?: string;
}

export function StaggerItem({ children, className = "" }: StaggerItemProps) {
    const reducedMotion = useReducedMotion();

    // HYDRATION FIX: Always render motion.div for consistent SSR/CSR output
    return (
        <motion.div
            className={className}
            variants={reducedMotion ? undefined : {
                hidden: { opacity: 0, y: 20 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: DURATION.normal,
                        ease: EASING.outExpo,
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
}

