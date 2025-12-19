"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiHome, FiGrid, FiFileText, FiLogOut, FiCheck, FiSettings } from "react-icons/fi";
import { MagneticElement } from "@/components/motion/MagneticElement";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";

export function AdminNavBar() {
    const pathname = usePathname();
    const router = useRouter();
    const reducedMotion = useReducedMotion();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // Don't show nav on login page
    if (pathname === "/admin/login") return null;

    const handleLogout = async () => {
        setIsLoggingOut(true);

        // Sign out properly
        const supabase = createClient();
        await supabase.auth.signOut();
        sessionStorage.removeItem("adminLoginTime");

        // Show success message for 2 seconds then redirect
        setTimeout(() => {
            router.push("/");
        }, 2000);
    };

    const navItems = [
        { href: "/admin", icon: <FiHome className="w-4 h-4" />, label: "Home" },
        { href: "/admin/projects", icon: <FiGrid className="w-4 h-4" />, label: "Projects" },
        { href: "/admin/posts", icon: <FiFileText className="w-4 h-4" />, label: "Posts" },
        { href: "/admin/settings", icon: <FiSettings className="w-4 h-4" />, label: "Settings" },
    ];

    return (
        <>
            <AnimatePresence>
                {isLoggingOut && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="glass-card p-8 text-center max-w-sm mx-4 flex flex-col items-center gap-4"
                        >
                            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-2">
                                <FiCheck className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-display text-bone">Logged out successfully</h3>
                            <p className="text-stone">Redirecting to Main page...</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <nav
                className="fixed bottom-10 md:bottom-6 left-1/2 -translate-x-1/2 z-50"
                aria-label="Admin navigation"
            >
                <motion.div
                    className="glass-nav flex items-center gap-1 px-2 py-2 rounded-full"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: 0.5,
                    }}
                >
                    {navItems.map((item) => {
                        const isActive = pathname === item.href ||
                            (item.href !== "/admin" && pathname?.startsWith(item.href));
                        return (
                            <MagneticElement key={item.href} strength={0.15} hoverScale={1.05}>
                                <Link
                                    href={item.href}
                                    className={`
                                        relative flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-2.5 rounded-full
                                        transition-all duration-300 ease-out
                                        ${isActive
                                            ? "text-bone bg-accent/20"
                                            : "text-fog hover:text-bone hover:bg-white/5"
                                        }
                                    `}
                                    aria-current={isActive ? "page" : undefined}
                                >
                                    {/* Active indicator */}
                                    {isActive && !reducedMotion && (
                                        <motion.span
                                            className="absolute inset-0 bg-accent/15 rounded-full -z-10"
                                            layoutId="admin-nav-indicator"
                                            transition={{
                                                type: "spring",
                                                stiffness: 350,
                                                damping: 30,
                                            }}
                                        />
                                    )}

                                    <span className="text-xs sm:text-sm opacity-70">{item.icon}</span>
                                    <span className="text-xs sm:text-sm font-light hidden sm:inline">{item.label}</span>
                                </Link>
                            </MagneticElement>
                        );
                    })}

                    <div className="w-px h-6 bg-white/10 mx-1" />

                    <MagneticElement strength={0.15} hoverScale={1.05}>
                        <button
                            onClick={handleLogout}
                            className="relative flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-2.5 rounded-full
                                    transition-all duration-300 ease-out
                                    text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            title="Logout"
                        >
                            <span className="text-xs sm:text-sm opacity-70"><FiLogOut className="w-4 h-4" /></span>
                            <span className="text-xs sm:text-sm font-light hidden sm:inline">Logout</span>
                        </button>
                    </MagneticElement>
                </motion.div>
            </nav>
        </>
    );
}
