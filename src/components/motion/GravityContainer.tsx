"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { SCROLL_CONFIG, SPRING_CONFIG } from "@/lib/motion/config";
import { useIsMobile } from "@/lib/hooks/useIsMobile";

interface GravityContainerProps {
    children: ReactNode;
    /** Resistance level: 'light' | 'medium' | 'heavy' | 'anchored' */
    resistance?: keyof typeof SCROLL_CONFIG.resistanceLevels;
    /** Custom resistance value (0-1) */
    customResistance?: number;
    /** Additional className */
    className?: string;
    /** Disable on mobile */
    disableOnMobile?: boolean;
}

/**
 * GravityContainer - A scroll-resistant wrapper that lags behind scroll
 * Elements inside feel like they have mass and resist being moved
 */
export function GravityContainer({
    children,
    resistance = "medium",
    customResistance,
    className = "",
    disableOnMobile = true,
}: GravityContainerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const isMobile = useIsMobile();

    // Get scroll progress relative to the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Calculate resistance value
    const resistanceValue = customResistance ?? SCROLL_CONFIG.resistanceLevels[resistance];

    // Calculate the offset based on scroll position and resistance
    // Higher resistance = more lag behind scroll
    const rawY = useTransform(
        scrollYProgress,
        [0, 1],
        [50 * resistanceValue, -50 * resistanceValue]
    );

    // Apply spring physics to the movement
    const y = useSpring(rawY, {
        stiffness: SPRING_CONFIG.gentle.stiffness,
        damping: SPRING_CONFIG.gentle.damping,
        mass: SPRING_CONFIG.gentle.mass * (1 + resistanceValue),
    });

    // Performance: On mobile or reduced motion, simple static render
    // This avoids the GPU/Composite layer overhead of transforms
    if (reducedMotion || (disableOnMobile && isMobile)) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            ref={containerRef}
            className={`gravity-resist ${className}`}
            style={{ y }}
        >
            {children}
        </motion.div>
    );
}
