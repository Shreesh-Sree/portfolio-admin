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
                // Check Supabase session
                const { data: { session }, error } = await supabase.auth.getSession();

                if (error || !session) {
                    throw new Error("No session");
                }

                // Check optional session timeout (1 hour inactivity)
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
                    // Initialize if missing
                    sessionStorage.setItem("adminLoginTime", Date.now().toString());
                }

                setIsAuthenticated(true);
            } catch (error) {
                // Not authenticated or expired
                router.push("/admin/login");
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, [pathname, router, supabase]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-ink flex items-center justify-center">
                <div className="text-accent">
                    <svg className="animate-spin w-8 h-8" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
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
