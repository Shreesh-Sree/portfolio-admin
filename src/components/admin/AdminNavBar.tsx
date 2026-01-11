"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiHome, FiGrid, FiFileText, FiLogOut, FiSettings, FiActivity } from "react-icons/fi";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";

export function AdminNavBar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    // Don't show nav on login page
    if (pathname === "/admin/login") return null;

    const handleLogout = async () => {
        setIsLoggingOut(true);
        const supabase = createClient();
        await supabase.auth.signOut();
        sessionStorage.removeItem("adminLoginTime");
        setTimeout(() => {
            router.push("/");
        }, 1500);
    };

    const navItems = [
        { href: "/admin", icon: <FiHome />, label: "CMD_CNTR" },
        { href: "/admin/projects", icon: <FiGrid />, label: "PROJECTS" },
        { href: "/admin/posts", icon: <FiFileText />, label: "LOGS" },
        { href: "/admin/settings", icon: <FiSettings />, label: "CONFIG" },
    ];

    return (
        <>
            <AnimatePresence>
                {isLoggingOut && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md"
                    >
                        <div className="border border-red-500/50 bg-red-500/10 p-8 text-center max-w-sm mx-4 relative overflow-hidden"> 
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500/50 animate-scanline" />
                            <h3 className="text-xl font-mono font-bold text-red-500 mb-2 tracking-widest uppercase">
                                TERMINATING_SESSION
                            </h3>
                            <p className="text-red-400/70 font-mono text-xs">Purging access tokens...</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <nav className="flex items-center gap-2 bg-black/80 backdrop-blur-xl border border-white/10 px-4 py-3 rounded-none">
                {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href));
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`
                                relative flex items-center gap-2 px-4 py-2 font-mono text-[10px] tracking-widest uppercase
                                transition-all duration-300
                                ${isActive
                                    ? "bg-white text-black font-bold"
                                    : "text-white/50 hover:text-white hover:bg-white/10"
                                }
                            `}
                        >
                            <span className="text-base">{item.icon}</span>
                            <span className="hidden sm:inline">{item.label}</span>
                            
                            {/* Corner Accents for Active */}
                            {isActive && (
                                <>
                                    <span className="absolute top-0 left-0 w-1 h-1 bg-black" />
                                    <span className="absolute bottom-0 right-0 w-1 h-1 bg-black" />
                                </>
                            )}
                        </Link>
                    );
                })}

                <div className="w-[1px] h-6 bg-white/20 mx-2" />

                <button
                    onClick={handleLogout}
                     className="relative flex items-center gap-2 px-4 py-2 font-mono text-[10px] tracking-widest uppercase text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
                    title="Terminate Session"
                >
                    <FiLogOut className="text-base" />
                    <span className="hidden sm:inline">EXIT</span>
                </button>
            </nav>
        </>
    );
}
