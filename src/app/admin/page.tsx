import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { CallbackRequestsSection } from "@/components/admin/CallbackRequestsSection";
import {
    FiFolder, FiFileText, FiEdit2, FiZap, FiPlus,
    FiClock, FiActivity, FiArrowRight, FiLayout, FiCpu, FiDatabase, FiGrid
} from "react-icons/fi";

export const revalidate = 30;

// HUD Stat Component
const HudStat = ({ label, value, icon, href }: { label: string, value: number, icon: React.ReactNode, href: string }) => (
    <Link href={href} className="group relative block bg-white/5 border border-white/10 p-6 overflow-hidden hover:border-accent/50 transition-colors duration-300">
        <div className="flex justify-between items-start mb-4">
            <span className="text-white/40 group-hover:text-accent transition-colors">{icon}</span>
            <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest group-hover:text-accent transition-colors">
                [OPEN]
            </span>
        </div>
        <div className="relative z-10">
            <h3 className="text-3xl font-mono font-bold text-white mb-1 group-hover:text-accent transition-colors">{value}</h3>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">{label}</p>
        </div>
        
        {/* Corner accents */}
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 group-hover:border-accent/50 transition-colors" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 group-hover:border-accent/50 transition-colors" />
    </Link>
);

// Quick Action Button
const QuickAction = ({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) => (
    <Link 
        href={href}
        className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 group"
    >
        <span className="text-accent group-hover:text-white transition-colors">{icon}</span>
        <span className="font-mono text-xs uppercase tracking-wider">{label}</span>
        <FiArrowRight className="ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
    </Link>
);

// Recent Item Row
const RecentItem = ({ title, type, action, time }: { title: string, type: "project" | "post", action: string, time: string }) => (
    <div className="grid grid-cols-12 gap-4 py-3 border-b border-white/5 hover:bg-white/5 transition-colors items-center">
        <div className="col-span-2 md:col-span-1">
            <span className={`text-[10px] font-mono uppercase px-2 py-1 rounded bg-white/5 ${type === 'project' ? 'text-blue-400' : 'text-purple-400'}`}>
                {type === 'project' ? 'PROJ' : 'POST'}
            </span>
        </div>
        <div className="col-span-6 md:col-span-8 font-mono text-sm text-white/80 truncate">
            {title}
        </div>
        <div className="col-span-2 font-mono text-xs text-white/40 uppercase text-right">
            {action}
        </div>
         <div className="col-span-2 md:col-span-1 font-mono text-xs text-white/30 text-right">
            {time}
        </div>
    </div>
);

export default async function AdminDashboard() {
    const supabase = await createServerSupabaseClient();

    const [
        { count: projectCount },
        { count: postCount },
        { count: publishedProjectCount },
        { count: publishedPostCount },
        { data: recentProjects },
        { data: recentPosts }
    ] = await Promise.all([
        supabase.from("projects").select("*", { count: "exact", head: true }),
        supabase.from("posts").select("*", { count: "exact", head: true }),
        supabase.from("projects").select("*", { count: "exact", head: true }).eq("is_published", true),
        supabase.from("posts").select("*", { count: "exact", head: true }).eq("is_published", true),
        supabase.from("projects").select("id, title, updated_at, created_at").order("updated_at", { ascending: false }).limit(3),
        supabase.from("posts").select("id, title, updated_at, created_at, published_at").order("updated_at", { ascending: false }).limit(3)
    ]);

    const draftsCount = (projectCount || 0) + (postCount || 0) - ((publishedProjectCount || 0) + (publishedPostCount || 0));

    const activity = [
        ...(recentProjects || []).map((p) => ({
            id: p.id,
            title: p.title,
            type: "project" as const,
            date: p.updated_at,
            action: p.created_at === p.updated_at ? "created" : "updated",
        })),
        ...(recentPosts || []).map((p) => ({
            id: p.id,
            title: p.title,
            type: "post" as const,
            date: p.updated_at,
            action: p.published_at ? "published" : (p.created_at === p.updated_at ? "created" : "updated"),
        })),
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);

    return (
        <div className="space-y-16">
            
            {/* Header / Status */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-8 border-b border-white/10">
                <div>
                     <div className="flex items-center gap-2 text-accent text-xs font-mono mb-2 tracking-widest uppercase">
                        <FiCpu />
                        <span>Core_System</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                        DASHBOARD
                    </h1>
                </div>
                <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
                         <span className="text-xs font-mono text-green-500 tracking-wider">ONLINE</span>
                    </div>
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
                        v2.5.0-RC // {new Date().toLocaleDateString()}
                    </span>
                </div>
            </div>

            {/* Metrics Grid */}
            <div>
                 <div className="flex items-center gap-2 mb-6">
                    <FiDatabase className="text-accent" />
                    <span className="text-xs font-mono text-white/50 uppercase tracking-widest">Database_Metrics</span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <HudStat label="Projects" value={projectCount || 0} href="/admin/projects" icon={<FiFolder className="w-5 h-5" />} />
                    <HudStat label="Posts" value={postCount || 0} href="/admin/posts" icon={<FiFileText className="w-5 h-5" />} />
                    <HudStat label="Drafts" value={draftsCount || 0} href="/admin/posts?filter=draft" icon={<FiEdit2 className="w-5 h-5" />} />
                 </div>
            </div>

            {/* Quick Actions */}
            <div>
                <div className="flex items-center gap-2 mb-6">
                    <FiZap className="text-accent" />
                    <span className="text-xs font-mono text-white/50 uppercase tracking-widest">Command_Modules</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <QuickAction href="/admin/projects/new" icon={<FiPlus />} label="Initialize New Project" />
                    <QuickAction href="/admin/posts/new" icon={<FiFileText />} label="Compose New Log Entry" />
                </div>
            </div>

             {/* Recent Activity */}
            <div>
                <div className="flex items-center gap-2 mb-6">
                    <FiClock className="text-accent" />
                    <span className="text-xs font-mono text-white/50 uppercase tracking-widest">System_Logs</span>
                </div>
                <div className="bg-black/40 border border-white/10 rounded-sm p-4 min-h-[200px]">
                    <div className="grid grid-cols-12 gap-4 pb-2 border-b border-white/10 mb-2 text-[10px] font-mono text-white/30 uppercase tracking-widest">
                        <div className="col-span-2 md:col-span-1">Type</div>
                        <div className="col-span-6 md:col-span-8">Entity</div>
                        <div className="col-span-2 text-right">Event</div>
                        <div className="col-span-2 md:col-span-1 text-right">Date</div>
                    </div>
                    
                    <div className="space-y-1">
                        {activity.length > 0 ? (
                            activity.map((item, i) => (
                                <RecentItem
                                    key={`${item.type}-${item.id}-${i}`}
                                    title={item.title}
                                    type={item.type}
                                    action={item.action}
                                    time={new Date(item.date).toLocaleDateString()}
                                />
                            ))
                        ) : (
                            <div className="py-12 text-center text-white/30 font-mono text-xs">
                                // NO RECENT SYSTEM EVENTS DETECTED
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Callback Requests (Assuming this component handles its own styling, but we wrap it) */}
            <div>
                 <div className="flex items-center gap-2 mb-6">
                    <FiActivity className="text-accent" />
                    <span className="text-xs font-mono text-white/50 uppercase tracking-widest">Communication_Relay</span>
                </div>
                <CallbackRequestsSection />
            </div>

        </div>
    );
}
