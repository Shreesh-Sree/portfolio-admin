"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { SCROLL_CONFIG, SPRING_CONFIG } from "@/lib/motion/config";

interface ParallaxLayerProps {
    children: ReactNode;
    /** Depth level: 'far' | 'mid' | 'near' | 'foreground' */
    depth?: keyof typeof SCROLL_CONFIG.parallaxDepths;
    /** Custom speed multiplier (negative = opposite direction) */
    speed?: number;
    /** Direction of parallax movement */
    direction?: "vertical" | "horizontal";
    /** Additional className */
    className?: string;
    /** Enable 3D perspective effect */
    perspective?: boolean;
}

/**
 * ParallaxLayer - Creates depth through differential scroll speeds
 * Elements at different depths move at different rates
 */
export function ParallaxLayer({
    children,
    depth = "mid",
    speed,
    direction = "vertical",
    className = "",
    perspective = false,
}: ParallaxLayerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();

    // Get scroll progress
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Calculate speed multiplier
    const speedMultiplier = speed ?? SCROLL_CONFIG.parallaxDepths[depth];
    const range = 100 * speedMultiplier;

    // Transform based on direction
    const rawValue = useTransform(
        scrollYProgress,
        [0, 1],
        [range, -range]
    );

    // Smooth spring physics
    const smoothValue = useSpring(rawValue, {
        stiffness: SPRING_CONFIG.gentle.stiffness * 1.5,
        damping: SPRING_CONFIG.gentle.damping,
        mass: SPRING_CONFIG.gentle.mass,
    });

    // Scale for 3D depth effect
    const scale = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [1 - speedMultiplier * 0.1, 1, 1 + speedMultiplier * 0.1]
    );

    // If reduced motion, skip the effect
    if (reducedMotion) {
        return <div className={className}>{children}</div>;
    }

    const isVertical = direction === "vertical";

    return (
        <motion.div
            ref={containerRef}
            className={`parallax-layer ${className}`}
            style={{
                y: isVertical ? smoothValue : 0,
                x: !isVertical ? smoothValue : 0,
                scale: perspective ? scale : 1,
                transformStyle: perspective ? "preserve-3d" : "flat",
            }}
        >
            {children}
        </motion.div>
    );
}
