"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScaleTouchProps {
    children: ReactNode;
    className?: string;
    scale?: number;
    onClick?: () => void;
}

/**
 * ScaleTouch - A wrapper for buttery smooth touch feedback using Framer Motion
 * 
 * Replaces the static :active state with a physics-based spring animation
 * that feels responsive and tactile on mobile devices.
 */
export function ScaleTouch({
    children,
    className = "",
    scale = 0.96, // Slight "squish" feel
    onClick
}: ScaleTouchProps) {
    return (
        <motion.div
            className={className}
            whileTap={{ scale }}
            transition={{
                type: "spring",
                stiffness: 400,
                damping: 15,
                mass: 1
            }}
            onClick={onClick}
        >
            {children}
        </motion.div>
    );
}
