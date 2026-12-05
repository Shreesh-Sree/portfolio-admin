"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { adminLogout } from "./AdminAuthGuard";
import { FiExternalLink } from "react-icons/fi";

const SESSION_TIMEOUT = 60 * 60 * 1000;

export function AdminHeader() {
    const pathname = usePathname();
    const [time, setTime] = useState("");

    useEffect(() => {
        if (pathname === "/admin/login") return;

        const checkAuth = () => {
            const loginTime = sessionStorage.getItem("adminLoginTime");
            if (loginTime) {
                const elapsed = Date.now() - parseInt(loginTime);
                if (elapsed > SESSION_TIMEOUT) {
                    adminLogout();
                }
            }
        };

        checkAuth();
        const interval = setInterval(checkAuth, 60 * 1000);
        return () => clearInterval(interval);
    }, [pathname]);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString("en-US", { hour12: false, hour: '2-digit', minute: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4 pointer-events-none">
            <div className="max-w-[1400px] mx-auto flex items-start justify-between pointer-events-auto mix-blend-difference">
                 {/* Left: Site Link */}
                <Link
                    href="https://shreesh.algoqx.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50 hover:text-accent transition-colors group"
                >
                    <span>shreesh.algoqx.tech</span>
                    <FiExternalLink className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                {/* Right: System Status */}
                <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">
                            SYS_ONLINE
                        </span>
                    </div>
                    <span className="text-[10px] font-mono text-white/30 tracking-widest">
                        T-{time}
                    </span>
                </div>
            </div>
        </header>
    );
}
