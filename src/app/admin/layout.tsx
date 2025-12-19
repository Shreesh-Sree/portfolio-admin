import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminAuthGuard } from "@/components/admin/AdminAuthGuard";
import { AdminNavBar } from "@/components/admin/AdminNavBar";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Check authentication
    // For now, we'll allow access since Supabase isn't configured
    // In production, uncomment the auth check below

    /*
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      redirect("/admin/login");
    }
    */

    return (
        <div className="min-h-screen bg-ink relative overflow-hidden">
            {/* Ambient Blooms / Super Orange Gradients */}
            <div className="fixed top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent/15 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] pointer-events-none z-0 mix-blend-screen" />
            <div className="fixed top-[20%] left-[-10%] w-[400px] h-[400px] bg-accent/5 rounded-full blur-[80px] pointer-events-none z-0" />

            {/* Auth Guard - Protecc */}
            <AdminAuthGuard>
                {/* Content wrapper with z-index to sit above blooms */}
                <div className="relative z-10">
                    {/* Admin header with logout */}
                    <AdminHeader />

                    {/* Admin content */}
                    <main className="max-w-6xl mx-auto px-6 pt-32 pb-8 mb-20">
                        {children}
                    </main>

                    {/* Bottom nav for admin */}
                    <AdminNavBar />
                </div>
            </AdminAuthGuard>
        </div>
    );
}

