import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { deletePost } from "../actions";
import { DeleteButton } from "../components/delete-button";
import { ScaleTouch } from "@/components/motion/ScaleTouch";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
    const supabase = await createServerSupabaseClient();

    // Fetch post list, optimized for speed (specific fields only)
    const { data: posts, error } = await supabase
        .from("posts")
        .select("id, title, slug, is_published, published_at")
        .order("created_at", { ascending: false });

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl text-bone font-light">Posts</h1>
                    <p className="text-smoke text-sm mt-1">
                        Manage your thoughts and writings
                    </p>
                </div>
                <ScaleTouch>
                    <Link
                        href="/admin/posts/new"
                        className="px-5 py-2.5 bg-accent/90 hover:bg-accent text-bone text-sm font-medium rounded-lg 
                                 hover:shadow-[0_0_15px_rgba(var(--accent-rgb),0.3)] transition-all duration-300
                                 flex items-center gap-2"
                    >
                        + New Post
                    </Link>
                </ScaleTouch>
            </div>

            <div className="border border-ash/20 rounded-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-ash/10 text-smoke font-mono uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4 font-medium">Title</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Published</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-ash/10">
                        {posts && posts.length > 0 ? (
                            posts.map((post) => (
                                <tr key={post.id} className="hover:bg-ash/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-bone">{post.title}</div>
                                        <div className="text-smoke/50 text-xs mt-1">{post.slug}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {post.is_published ? (
                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                                                Published
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                                                Draft
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-smoke font-mono">
                                        {post.published_at ? new Date(post.published_at).toLocaleDateString() : "-"}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-3">
                                            <Link
                                                href={`/admin/posts/${post.id}`}
                                                className="text-fog hover:text-bone transition-colors"
                                            >
                                                Edit
                                            </Link>
                                            <DeleteButton
                                                onDelete={deletePost.bind(null, post.id)}
                                                resourceName="post"
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-smoke">
                                    No posts found. Write something new.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
