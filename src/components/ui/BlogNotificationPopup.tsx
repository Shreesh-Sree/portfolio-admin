"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import Link from "next/link";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { Post } from "@/lib/supabase/types";
import { FiX, FiArrowRight } from "react-icons/fi";

interface BlogNotificationPopupProps {
    latestPost: Post | null;
}

const POPUP_STORAGE_PREFIX = "blog-popup-dismissed-";

export function BlogNotificationPopup({ latestPost }: BlogNotificationPopupProps) {
    const [mounted, setMounted] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted || !latestPost) return;

        const dismissedKey = `${POPUP_STORAGE_PREFIX}${latestPost.slug}`;
        const isDismissed = sessionStorage.getItem(dismissedKey);

        if (!isDismissed) {
            const timer = setTimeout(() => {
                setShowPopup(true);
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [mounted, latestPost]);

    // Auto-dismiss after 30 seconds
    useEffect(() => {
        if (!showPopup) return;

        const timer = setTimeout(() => {
            handleDismiss();
        }, 30000);

        return () => clearTimeout(timer);
    }, [showPopup]);

    const handleDismiss = () => {
        if (latestPost) {
            const dismissedKey = `${POPUP_STORAGE_PREFIX}${latestPost.slug}`;
            sessionStorage.setItem(dismissedKey, "true");
        }
        setShowPopup(false);
    };

    // Handle swipe to dismiss on mobile (swipe right now since it's on the right)
    const handleDragEnd = (_: any, info: PanInfo) => {
        if (info.offset.x > 100) {
            handleDismiss();
        }
    };

    if (!mounted || !latestPost) return null;

    return (
        <AnimatePresence>
            {showPopup && (
                <motion.div
                    initial={reducedMotion ? { opacity: 0 } : { x: 400, opacity: 0 }}
                    animate={reducedMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { x: 400, opacity: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 35,
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 400 }}
                    dragElastic={0.2}
                    onDragEnd={handleDragEnd}
                    className="fixed bottom-32 md:bottom-24 right-4 md:right-6 z-40 
                               max-w-[calc(100vw-2rem)] md:max-w-xs"
                    style={{ touchAction: "pan-x" }}
                >
                    {/* Outer glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent/30 via-accent/10 to-transparent 
                                    rounded-2xl blur-lg opacity-60" />

                    {/* Liquid Glass Container */}
                    <div className="relative overflow-hidden rounded-2xl border border-white/15 
                                    bg-gradient-to-br from-white/10 via-white/5 to-ink/90
                                    backdrop-blur-2xl shadow-2xl shadow-accent/10">

                        {/* Liquid glass shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent 
                                        opacity-60 pointer-events-none" />

                        {/* Inner content */}
                        <div className="relative p-4">
                            {/* Header row with badge and close */}
                            <div className="flex items-center justify-between gap-3 mb-2">
                                <div className="flex items-center gap-2">
                                    {/* Pulsing dot */}
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                                    </span>
                                    <span className="text-accent font-mono text-xs tracking-widest uppercase font-semibold">
                                        New Post
                                    </span>
                                </div>
                                <button
                                    onClick={handleDismiss}
                                    className="text-fog hover:text-accent transition-colors p-1.5 -m-1
                                               hover:bg-accent/10 rounded-lg"
                                    aria-label="Dismiss notification"
                                >
                                    <FiX className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Title only - no description */}
                            <h4 className="text-bone font-medium text-base leading-snug mb-3 line-clamp-2">
                                {latestPost.title}
                            </h4>

                            {/* CTA Button */}
                            <Link
                                href={`/thoughts/${latestPost.slug}`}
                                onClick={handleDismiss}
                                className="group inline-flex items-center gap-2 px-3 py-1.5 
                                           bg-accent/10 hover:bg-accent/20 border border-accent/30
                                           rounded-lg text-accent text-sm font-medium
                                           transition-all duration-200"
                            >
                                <span>Read now</span>
                                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>

                            {/* Slide to close hint */}
                            <p className="text-smoke/50 text-xs mt-3 text-right italic">
                                Slide to close →
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
