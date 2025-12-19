"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/ThemeContext";
import { MagneticElement } from "@/components/motion/MagneticElement";
import { FiSun, FiMoon } from "react-icons/fi";

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Prevent hydration mismatch by not rendering theme-dependent content until mounted
    const currentTheme = mounted ? theme : "dark";

    return (
        <MagneticElement strength={0.15} hoverScale={1.05}>
            <motion.button
                onClick={toggleTheme}
                className="relative flex items-center justify-center w-10 h-10 rounded-full 
                           bg-accent/10 border border-accent/20 
                           hover:bg-accent/20 hover:border-accent/30 
                           transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle theme"
                suppressHydrationWarning
            >
                {/* Sun icon - visible in dark mode */}
                <motion.span
                    className="absolute text-accent"
                    initial={false}
                    animate={{
                        scale: currentTheme === "dark" ? 1 : 0,
                        opacity: currentTheme === "dark" ? 1 : 0,
                        rotate: currentTheme === "dark" ? 0 : 90,
                    }}
                    transition={{ duration: 0.3 }}
                >
                    <FiSun className="w-5 h-5" />
                </motion.span>

                {/* Moon icon - visible in light mode */}
                <motion.span
                    className="absolute text-accent"
                    initial={false}
                    animate={{
                        scale: currentTheme === "light" ? 1 : 0,
                        opacity: currentTheme === "light" ? 1 : 0,
                        rotate: currentTheme === "light" ? 0 : -90,
                    }}
                    transition={{ duration: 0.3 }}
                >
                    <FiMoon className="w-5 h-5" />
                </motion.span>
            </motion.button>
        </MagneticElement>
    );
}
