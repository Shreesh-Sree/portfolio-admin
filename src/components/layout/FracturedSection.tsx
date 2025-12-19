"use client";

import { ReactNode, useRef, useEffect, Children, cloneElement, useState, isValidElement } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { useReducedMotion } from "../../lib/motion/ReducedMotionContext";
import { SPRING_CONFIG } from "../../lib/motion/config";

interface FracturedSectionProps {
    children: ReactNode;
    /** Fracture intensity (0-1) */
    intensity?: number;
    /** Direction of fracture */
    direction?: "radial" | "horizontal" | "vertical" | "random";
    /** Additional className */
    className?: string;
    /** Scroll offset to start fracture */
    startOffset?: string;
    /** Scroll offset to end fracture */
    endOffset?: string;
}

/**
 * FracturedSection - Children animate independently on scroll
 * Creates a breaking apart / reassembling effect
 */
export function FracturedSection({
    children,
    intensity = 0.5,
    direction = "radial",
    className = "",
    startOffset = "start end",
    endOffset = "end start",
}: FracturedSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const [mounted, setMounted] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: [startOffset as any, endOffset as any],
    });

    useEffect(() => {
        setMounted(true);
    }, []);

    // Generate offsets for each child based on direction
    const getOffset = (index: number, total: number) => {
        const maxOffset = 100 * intensity;

        switch (direction) {
            case "radial": {
                const angle = (index / total) * Math.PI * 2;
                return {
                    x: Math.cos(angle) * maxOffset,
                    y: Math.sin(angle) * maxOffset,
                    rotate: (index - total / 2) * 5 * intensity,
                };
            }
            case "horizontal": {
                const spread = (index - (total - 1) / 2) / total;
                return {
                    x: spread * maxOffset * 2,
                    y: 0,
                    rotate: spread * 10 * intensity,
                };
            }
            case "vertical": {
                const spread = (index - (total - 1) / 2) / total;
                return {
                    x: 0,
                    y: spread * maxOffset * 2,
                    rotate: spread * 10 * intensity,
                };
            }
            case "random": {
                // Use index as seed for deterministic "randomness"
                const seed = (index * 13 + 7) % 17;
                return {
                    x: ((seed / 17) - 0.5) * maxOffset * 2,
                    y: (((seed * 3) % 17 / 17) - 0.5) * maxOffset * 2,
                    rotate: ((seed / 17) - 0.5) * 20 * intensity,
                };
            }
            default:
                return { x: 0, y: 0, rotate: 0 };
        }
    };

    // If reduced motion, render without effects
    if (reducedMotion) {
        return <div className={className}>{children}</div>;
    }

    const childArray = Children.toArray(children);

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            {childArray.map((child, index) => (
                <FracturePiece
                    key={index}
                    scrollProgress={scrollYProgress}
                    offset={getOffset(index, childArray.length)}
                    mounted={mounted}
                >
                    {child}
                </FracturePiece>
            ))}
        </div>
    );
}

interface FracturePieceProps {
    children: ReactNode;
    scrollProgress: MotionValue<number>;
    offset: { x: number; y: number; rotate: number };
    mounted: boolean;
}

function FracturePiece({ children, scrollProgress, offset, mounted }: FracturePieceProps) {
    // Transform scroll progress to piece offset
    // 0-0.3: assembled, 0.3-0.7: fractured, 0.7-1: reassembled
    const x = useTransform(
        scrollProgress,
        [0, 0.3, 0.7, 1],
        [0, offset.x, offset.x, 0]
    );

    const y = useTransform(
        scrollProgress,
        [0, 0.3, 0.7, 1],
        [0, offset.y, offset.y, 0]
    );

    const rotate = useTransform(
        scrollProgress,
        [0, 0.3, 0.7, 1],
        [0, offset.rotate, offset.rotate, 0]
    );

    const opacity = useTransform(
        scrollProgress,
        [0, 0.2, 0.5, 0.8, 1],
        [1, 0.8, 0.6, 0.8, 1]
    );

    // Apply springs
    const springX = useSpring(x, SPRING_CONFIG.gentle);
    const springY = useSpring(y, SPRING_CONFIG.gentle);
    const springRotate = useSpring(rotate, SPRING_CONFIG.gentle);

    if (!mounted) {
        return <div>{children}</div>;
    }

    return (
        <motion.div
            className="fracture-piece"
            style={{
                x: springX,
                y: springY,
                rotate: springRotate,
                opacity,
            }}
        >
            {children}
        </motion.div>
    );
}
