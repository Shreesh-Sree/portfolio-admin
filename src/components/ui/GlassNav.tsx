"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface GlassNavProps {
    backHref?: string;
    backLabel?: string;
    pageTitle: string;
}

export default function GlassNav({
    backHref = "/",
    backLabel = "← back",
    pageTitle,
}: GlassNavProps) {
    return (
        <header className="fixed top-0 left-0 right-0 z-50" suppressHydrationWarning>
            <nav className="container-wide py-4 flex justify-between items-center" suppressHydrationWarning>
                {/* Back button with glass effect */}
                <Link href={backHref} className="group">
                    <motion.span
                        className="relative inline-flex items-center px-4 py-2 text-sm font-mono tracking-wider bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/10 dark:border-white/10 rounded-full text-bone dark:text-bone hover:bg-accent/10 hover:border-accent/30 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {/* Glow effect on hover */}
                        <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 bg-gradient-to-r from-accent/20 via-transparent to-accent/20 blur-xl transition-opacity duration-500 -z-10" />
                        {backLabel}
                    </motion.span>
                </Link>

                {/* Page title with glass effect */}
                <motion.span
                    className="relative inline-flex items-center px-4 py-2 text-sm font-mono bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/10 dark:border-white/10 rounded-full text-bone/60 dark:text-bone/60"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    {pageTitle}
                </motion.span>
            </nav>
        </header>
    );
}
