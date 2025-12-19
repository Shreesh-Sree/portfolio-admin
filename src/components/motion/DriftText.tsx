"use client";

import { ReactNode, useRef, useEffect, useState, useMemo } from "react";
import { motion, useScroll, useTransform, useSpring, useInView, MotionValue } from "framer-motion";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { SPRING_CONFIG } from "@/lib/motion/config";

interface DriftTextProps {
    children: ReactNode;
    /** Trigger type: 'scroll' | 'hover' | 'view' */
    trigger?: "scroll" | "hover" | "view";
    /** Weight range for font-weight variation [min, max] */
    weightRange?: [number, number];
    /** Width range for font-width variation [min, max] */
    widthRange?: [number, number];
    /** Additional className */
    className?: string;
    /** Text element to render */
    as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div";
    /** Duration for transitions */
    duration?: number;
}

/**
 * DriftText - Text that morphs via variable font axes
 * Weight and width animate based on scroll, hover, or viewport entry
 */
export function DriftText({
    children,
    trigger = "scroll",
    weightRange = [300, 700],
    widthRange = [90, 110],
    className = "",
    as = "span",
    duration = 0.6,
}: DriftTextProps) {
    const textRef = useRef<HTMLSpanElement>(null);
    const reducedMotion = useReducedMotion();
    const [isHovered, setIsHovered] = useState(false);
    const isInView = useInView(textRef, { once: false, margin: "-20%" });

    // Scroll-based values
    const { scrollYProgress } = useScroll({
        target: textRef,
        offset: ["start end", "end start"],
    });

    // Transform scroll to font values
    const scrollWeight = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [weightRange[0], weightRange[1], weightRange[0]]
    );

    const scrollWidth = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [widthRange[0], widthRange[1], widthRange[0]]
    );

    // Apply springs
    const springWeight = useSpring(scrollWeight, {
        stiffness: SPRING_CONFIG.gentle.stiffness,
        damping: SPRING_CONFIG.gentle.damping,
    });

    const springWidth = useSpring(scrollWidth, {
        stiffness: SPRING_CONFIG.gentle.stiffness,
        damping: SPRING_CONFIG.gentle.damping,
    });

    // Combine weight and width into font-variation-settings for scroll trigger
    const fontVariationSettings = useTransform<number[], string>(
        [springWeight, springWidth],
        ([w, wd]) => `'wght' ${w}, 'wdth' ${wd}`
    );

    // State-based values for hover/view triggers
    const [weight, setWeight] = useState(weightRange[0]);
    const [width, setWidth] = useState(widthRange[0]);

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        setIsMobile(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
    }, []);

    useEffect(() => {
        if (trigger === "hover") {
            // On mobile, treat hover trigger as view trigger
            const active = isMobile ? isInView : isHovered;
            setWeight(active ? weightRange[1] : weightRange[0]);
            setWidth(active ? widthRange[1] : widthRange[0]);
        } else if (trigger === "view") {
            setWeight(isInView ? weightRange[1] : weightRange[0]);
            setWidth(isInView ? widthRange[1] : widthRange[0]);
        }
    }, [trigger, isHovered, isInView, weightRange, widthRange, isMobile]);

    // If reduced motion, render static text
    if (reducedMotion) {
        const Tag = as;
        return (
            <Tag className={className}>
                {children}
            </Tag>
        );
    }

    // Create the motion component based on 'as' prop
    const MotionSpan = motion.span;

    if (trigger === "scroll") {
        return (
            <MotionSpan
                ref={textRef}
                className={`font-morph inline ${className}`}
                style={{ fontVariationSettings }}
            >
                {children}
            </MotionSpan>
        );
    }

    // For hover/view triggers, use CSS transitions
    return (
        <MotionSpan
            ref={textRef}
            className={`font-morph inline ${className}`}
            animate={{
                fontWeight: weight,
            }}
            transition={{ duration }}
            onMouseEnter={trigger === "hover" ? () => setIsHovered(true) : undefined}
            onMouseLeave={trigger === "hover" ? () => setIsHovered(false) : undefined}
            style={{
                fontVariationSettings: `'wght' ${weight}, 'wdth' ${width}`,
                transition: `font-variation-settings ${duration}s cubic-bezier(0.16, 1, 0.3, 1)`,
            }}
        >
            {children}
        </MotionSpan>
    );
}
