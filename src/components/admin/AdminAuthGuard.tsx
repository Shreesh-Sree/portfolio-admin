"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface AdminAuthGuardProps {
    children: React.ReactNode;
}

export function AdminAuthGuard({ children }: AdminAuthGuardProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        // Skip auth check on login page
        if (pathname === "/admin/login") {
            setIsLoading(false);
            setIsAuthenticated(true);
            return;
        }

        const checkAuth = async () => {
            try {
                const { data: { session }, error } = await supabase.auth.getSession();

                if (error || !session) {
                    throw new Error("No session");
                }

                const loginTime = sessionStorage.getItem("adminLoginTime");
                if (loginTime) {
                    const elapsed = Date.now() - parseInt(loginTime);
                    const ONE_HOUR = 60 * 60 * 1000;

                    if (elapsed > ONE_HOUR) {
                        await supabase.auth.signOut();
                        sessionStorage.removeItem("adminLoginTime");
                        throw new Error("Session expired");
                    }
                } else {
                    sessionStorage.setItem("adminLoginTime", Date.now().toString());
                }

                setIsAuthenticated(true);
            } catch (error) {
                router.push("/admin/login");
            } finally {
                // Minimum loading time for effect
                setTimeout(() => setIsLoading(false), 500);
            }
        };

        checkAuth();
    }, [pathname, router, supabase]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#050505] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
                     <div className="flex flex-col items-center gap-1">
                        <span className="text-accent font-doto text-xl tracking-widest animate-pulse">
                            ACCESSING_MAINFRAME
                        </span>
                        <span className="text-white/30 font-mono text-[10px] tracking-[0.2em] uppercase">
                            Verifying Credentials...
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    if (!isAuthenticated && pathname !== "/admin/login") {
        return null;
    }

    return <>{children}</>;
}

// Logout function to be used by AdminHeader
export async function adminLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    sessionStorage.removeItem("adminLoginTime");
    window.location.href = "/admin/login";
}
