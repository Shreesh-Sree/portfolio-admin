import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { deletePost } from "../actions";
import { DeleteButton } from "../components/delete-button";
import { FiFileText, FiPlus, FiEdit3 } from "react-icons/fi";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
    const supabase = await createServerSupabaseClient();

    const { data: posts } = await supabase
        .from("posts")
        .select("id, title, slug, is_published, published_at")
        .order("created_at", { ascending: false });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-6">
                <div>
                     <div className="flex items-center gap-2 text-accent text-xs font-mono mb-2 tracking-widest uppercase">
                        <FiFileText />
                        <span>Database__Posts</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                        SYSTEM LOGS
                    </h1>
                </div>
                <Link
                    href="/admin/posts/new"
                    className="group flex items-center gap-2 px-6 py-3 bg-white text-black hover:bg-accent hover:text-white transition-all duration-300 font-mono text-xs uppercase tracking-widest font-bold"
                >
                    <FiPlus className="group-hover:rotate-90 transition-transform duration-300" />
                    <span>Initialize New Log</span>
                </Link>
            </div>

            <div className="bg-black/20 border border-white/10">
                {/* Header Row */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/10 text-[10px] uppercase tracking-widest text-white/40 font-mono">
                    <div className="col-span-6">Title / Slug</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-2">Date</div>
                    <div className="col-span-2 text-right">Operations</div>
                </div>

                {/* Data Rows */}
                <div className="divide-y divide-white/5">
                    {posts && posts.length > 0 ? (
                        posts.map((post) => (
                            <div key={post.id} className="group grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-4 hover:bg-white/5 transition-colors items-center relative overflow-hidden">
                                {/* Scanline effect */}
                                <div className="absolute inset-0 bg-accent/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out pointer-events-none" />

                                <div className="col-span-6 relative z-10">
                                    <h3 className="text-white font-mono font-bold truncate pr-4 group-hover:text-accent transition-colors">{post.title}</h3>
                                    <div className="text-white/30 text-xs font-mono truncate">{post.slug}</div>
                                </div>
                                
                                <div className="col-span-2 relative z-10">
                                     {post.is_published ? (
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] font-mono uppercase tracking-wider">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                            Active
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-mono uppercase tracking-wider">
                                             <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                            Draft
                                        </span>
                                    )}
                                </div>
                                
                                <div className="col-span-2 relative z-10 font-mono text-xs text-white/50">
                                    {post.published_at ? new Date(post.published_at).toLocaleDateString() : "---"}
                                </div>
                                
                                <div className="col-span-2 relative z-10 flex items-center justify-end gap-3">
                                    <Link
                                        href={`/admin/posts/${post.id}`}
                                        className="p-2 text-white/50 hover:text-white hover:bg-white/10 transition-all border border-transparent hover:border-white/20"
                                        title="Edit"
                                    >
                                        <FiEdit3 className="w-4 h-4" />
                                    </Link>
                                    <DeleteButton
                                        onDelete={deletePost.bind(null, post.id)}
                                        resourceName="post"
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="px-6 py-12 text-center text-white/30 font-mono text-xs uppercase tracking-widest">
                            // NO ENTRIES DETECTED
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
