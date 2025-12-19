"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { adminLogout } from "./AdminAuthGuard";
import { MagneticElement } from "@/components/motion/MagneticElement";

import { FiArrowLeft } from "react-icons/fi";

// Session timeout in milliseconds (1 hour)
const SESSION_TIMEOUT = 60 * 60 * 1000;

export function AdminHeader() {
    const router = useRouter();
    const pathname = usePathname();

    // Check authentication on mount and periodically
    useEffect(() => {
        // Skip on login page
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

        // Check on mount
        checkAuth();

        // Check every minute
        const interval = setInterval(checkAuth, 60 * 1000);

        return () => clearInterval(interval);
    }, [pathname]);

    return (
        <header className="fixed top-0 left-0 right-0 z-40 px-6 py-6 transition-all duration-300 pointer-events-none">
            <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
                {/* Left: Back Button */}
                <MagneticElement strength={0.2}>
                    <Link
                        href="https://shreesh-sree.dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 px-5 py-2.5 rounded-full 
                                 border border-white/10 bg-white/5 backdrop-blur-md
                                 text-sm font-mono text-fog hover:text-bone hover:border-white/20 hover:bg-white/10 
                                 transition-all duration-300"
                    >
                        <span className="group-hover:-translate-x-0.5 transition-transform duration-300">
                            <FiArrowLeft />
                        </span>
                        <span>Open Site</span>
                    </Link>
                </MagneticElement>

                {/* Right: Admin Badge */}
                <div className="px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md
                              text-sm font-mono text-fog tracking-wide">
                    admin
                </div>
            </div>
        </header>
    );
}


