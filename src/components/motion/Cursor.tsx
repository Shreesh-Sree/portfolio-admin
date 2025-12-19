"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
    const [isClient, setIsClient] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);

    // Mouse position
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Smooth spring animation
    const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    // Trail cursor with slower spring
    const trailConfig = { damping: 20, stiffness: 60, mass: 1.5 };
    const trailXSpring = useSpring(cursorX, trailConfig);
    const trailYSpring = useSpring(cursorY, trailConfig);

    useEffect(() => {
        setIsClient(true);
        // Check if device has a pointer (mouse) - excludes mobile/touch-only devices
        const hasPointer = window.matchMedia('(pointer: fine)').matches;
        setIsDesktop(hasPointer);
    }, []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
    }, [cursorX, cursorY]);

    const handleTouchMove = useCallback((e: TouchEvent) => {
        if (e.touches.length > 0) {
            cursorX.set(e.touches[0].clientX);
            cursorY.set(e.touches[0].clientY);
        }
    }, [cursorX, cursorY]);

    const handleMouseOver = useCallback((e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (
            target.tagName === "A" ||
            target.tagName === "BUTTON" ||
            target.closest("a") ||
            target.closest("button") ||
            target.hasAttribute("data-cursor-hover")
        ) {
            setIsHovering(true);
        }
    }, []);

    const handleMouseOut = useCallback(() => {
        setIsHovering(false);
    }, []);

    const handleMouseDown = useCallback(() => {
        setIsClicking(true);
    }, []);

    const handleMouseUp = useCallback(() => {
        setIsClicking(false);
    }, []);

    useEffect(() => {
        if (!isClient) return;

        // Hide default cursor (handled by CSS now, but good to keep as inconsistent backup)
        document.body.style.cursor = "none";

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("touchmove", handleTouchMove, { passive: true });
        window.addEventListener("touchstart", handleTouchMove, { passive: true });
        window.addEventListener("mouseover", handleMouseOver);
        window.addEventListener("mouseout", handleMouseOut);
        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);
        window.addEventListener("touchstart", handleMouseDown, { passive: true });
        window.addEventListener("touchend", handleMouseUp);

        return () => {
            document.body.style.cursor = "";
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchstart", handleTouchMove);
            window.removeEventListener("mouseover", handleMouseOver);
            window.removeEventListener("mouseout", handleMouseOut);
            window.removeEventListener("mousedown", handleMouseDown);
            window.removeEventListener("mouseup", handleMouseUp);
            window.removeEventListener("touchstart", handleMouseDown);
            window.removeEventListener("touchend", handleMouseUp);
        };
    }, [isClient, handleMouseMove, handleTouchMove, handleMouseOver, handleMouseOut, handleMouseDown, handleMouseUp]);

    // Don't render on server or mobile devices
    if (!isClient || !isDesktop) {
        return null;
    }

    const scale = isClicking ? 0.8 : isHovering ? 1.8 : 1;

    return (
        <>
            {/* Main cursor dot */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[99999]"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                }}
            >
                <motion.div
                    className="flex items-center justify-center"
                    style={{
                        width: 20,
                        height: 20,
                        marginLeft: -10,
                        marginTop: -10,
                    }}
                    animate={{ scale }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                >
                    <div
                        className="rounded-full"
                        style={{
                            width: 8,
                            height: 8,
                            backgroundColor: "var(--mist)",
                        }}
                    />
                </motion.div>
            </motion.div>

            {/* Trail ring */}
            <motion.div
                className="pointer-events-none fixed top-0 left-0 z-[99998]"
                style={{
                    x: trailXSpring,
                    y: trailYSpring,
                }}
            >
                <motion.div
                    style={{
                        width: 20,
                        height: 20,
                        marginLeft: -10,
                        marginTop: -10,
                    }}
                    animate={{ scale: isHovering ? 1.5 : 1, opacity: isClicking ? 0.5 : 1 }}
                    transition={{ type: "spring", damping: 20, stiffness: 200 }}
                >
                    <div
                        className="w-full h-full rounded-full"
                        style={{
                            border: "1px solid var(--mist)",
                            opacity: 0.5,
                        }}
                    />
                </motion.div>
            </motion.div>
        </>
    );
}
