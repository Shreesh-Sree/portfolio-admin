
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { CallbackRequestsSection } from "@/components/admin/CallbackRequestsSection";
import {
    FiFolder, FiFileText, FiEdit2, FiZap, FiPlus,
    FiClock, FiActivity, FiArrowRight, FiLayout
} from "react-icons/fi";
import { ScaleTouch } from "@/components/motion/ScaleTouch";

// ISR: Revalidate every 30 seconds for fresh data while keeping fast loads
export const revalidate = 30;

export default async function AdminDashboard() {
    const supabase = await createServerSupabaseClient();

    // Parallel fetch all counts and recent items for lightning-fast loading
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
        // Optimize: Fetch ONLY needed fields
        supabase.from("projects").select("id, title, updated_at, created_at").order("updated_at", { ascending: false }).limit(3),
        supabase.from("posts").select("id, title, updated_at, created_at, published_at").order("updated_at", { ascending: false }).limit(3)
    ]);

    const draftsCount = (projectCount || 0) + (postCount || 0) - ((publishedProjectCount || 0) + (publishedPostCount || 0));

    const stats = {
        projects: projectCount || 0,
        posts: postCount || 0,
        drafts: draftsCount || 0,
    };

    // Combine and sort activity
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
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-end justify-between">
                <div>
                    <h1 className="text-3xl text-bone font-light">Dashboard</h1>
                    <p className="text-smoke text-sm mt-1">
                        Manage your portfolio content
                    </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-smoke font-mono">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    System Online
                </div>
            </div>

            {/* Stats with glass cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    label="Projects"
                    value={stats.projects}
                    href="/admin/projects"
                    icon={<FiFolder className="w-8 h-8" />}
                />
                <StatCard
                    label="Posts"
                    value={stats.posts}
                    href="/admin/posts"
                    icon={<FiFileText className="w-8 h-8" />}
                />
                <StatCard
                    label="Drafts"
                    value={stats.drafts}
                    href="/admin/posts?filter=draft"
                    icon={<FiEdit2 className="w-8 h-8" />}
                />
            </div>

            {/* Quick actions */}
            <div className="pt-8 border-t border-ash/30">
                <h2 className="text-lg text-bone font-light mb-4 flex items-center gap-2">
                    <span className="text-accent"><FiZap /></span>
                    Quick Actions
                </h2>
                <div className="flex flex-wrap gap-4">
                    <ScaleTouch>
                        <Link
                            href="/admin/projects/new"
                            className="group flex items-center gap-3 px-5 py-4 
                                       glass-card rounded-xl
                                       text-bone text-sm font-medium
                                       border border-white/5
                                       hover:bg-accent/10 hover:border-accent/30 
                                       hover:shadow-[0_0_20px_rgba(var(--accent-rgb),0.1)]
                                       transition-all duration-300"
                        >
                            <span className="text-xl text-accent group-hover:scale-110 transition-transform"><FiPlus /></span>
                            New Project
                        </Link>
                    </ScaleTouch>
                    <ScaleTouch>
                        <Link
                            href="/admin/posts/new"
                            className="group flex items-center gap-3 px-5 py-4 
                                       glass-card rounded-xl
                                       text-bone text-sm font-medium
                                       border border-white/5
                                       hover:bg-accent/10 hover:border-accent/30 
                                       hover:shadow-[0_0_20px_rgba(var(--accent-rgb),0.1)]
                                       transition-all duration-300"
                        >
                            <span className="text-xl text-accent group-hover:scale-110 transition-transform"><FiFileText /></span>
                            New Post
                        </Link>
                    </ScaleTouch>
                </div>
            </div>

            {/* Callback Requests */}
            <CallbackRequestsSection />

            {/* Recent activity */}
            <div className="pt-8 border-t border-ash/30">
                <h2 className="text-lg text-bone font-light mb-4 flex items-center gap-2">
                    <span className="text-accent"><FiClock /></span>
                    Recent Activity
                </h2>
                <div className="space-y-1 bg-ink/50 rounded-xl border border-ash/20 overflow-hidden">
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
                        <div className="py-8 text-center">
                            <span className="text-3xl mb-2 block mx-auto w-fit text-smoke"><FiActivity /></span>
                            <p className="text-stone text-sm">No recent activity. Start creating!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function StatCard({
    label,
    value,
    href,
    icon
}: {
    label: string;
    value: number;
    href: string;
    icon: React.ReactNode;
}) {
    return (
        <ScaleTouch className="h-full">
            <Link
                href={href}
                className="group relative block p-6 h-full
                           glass-card
                           overflow-hidden
                           hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10
                           transition-all duration-500"
            >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 
                                group-hover:from-accent/5 group-hover:to-accent/10 
                                transition-all duration-500" />

                {/* Content */}
                <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                        <span className="text-accent/80 group-hover:text-accent transition-colors duration-300">{icon}</span>
                        <span className="text-smoke text-xs font-mono px-2 py-1 bg-white/5 rounded-full flex items-center gap-1 group-hover:bg-white/10 transition-colors">
                            view <FiArrowRight />
                        </span>
                    </div>
                    <p className="text-4xl text-bone font-light group-hover:text-accent transition-colors duration-300">
                        {value}
                    </p>
                    <p className="text-smoke text-sm mt-1">{label}</p>
                </div>
            </Link>
        </ScaleTouch>
    );
}

function RecentItem({
    title,
    type,
    action,
    time,
}: {
    title: string;
    type: "project" | "post";
    action: string;
    time: string;
}) {
    return (
        <div className="flex items-center justify-between py-3 px-4 
                        hover:bg-white/5 transition-colors duration-200
                        border-b border-ash/10 last:border-0">
            <div className="flex items-center gap-4">
                <span className={`text-xs font-mono uppercase px-2 py-1 rounded-md flex items-center gap-1
                                  ${type === 'project' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                    {type === 'project' ? <FiLayout /> : <FiFileText />}
                    {type}
                </span>
                <span className="text-bone font-light">{title}</span>
                <span className="text-xs text-accent/80 font-mono">{action}</span>
            </div>
            <span className="text-smoke text-sm font-mono">{time}</span>
        </div>
    );
}
