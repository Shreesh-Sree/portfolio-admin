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
    // Check authentication (Uncomment in production)
    /*
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      redirect("/admin/login");
    }
    */

    return (
        <div className="min-h-screen bg-[#050505] text-white relative font-mono selection:bg-accent selection:text-white">
             {/* Technical Grid Background */}
             <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
             <div className="fixed inset-0 bg-[radial-gradient(circle_800px_at_50%_40%,rgba(0,0,0,0),#050505)] pointer-events-none z-0" />

            {/* Auth Guard */}
            <AdminAuthGuard>
                <div className="relative z-10 flex flex-col min-h-screen">
                    
                    {/* Top Header - maybe simplified or removable if sidebar is used, but keeping for now */}
                    <AdminHeader />

                    <main className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-12 pt-24 mb-24">
                        {children}
                    </main>

                    {/* Bottom Dock / Nav */}
                    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
                        <AdminNavBar />
                    </div>
                </div>
            </AdminAuthGuard>
        </div>
    );
}
