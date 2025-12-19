"use client";

import { useTransition, useState } from "react";
import Link from "next/link";
import { Post } from "@/lib/supabase/types";
import { createPost, updatePost, verifyMDX } from "../actions";
import { MDXRemote } from "next-mdx-remote";
import { MDXComponents } from "@/components/mdx/MDXComponents";
import "highlight.js/styles/atom-one-dark.css";

interface PostFormProps {
    post?: Post;
}

export default function PostForm({ post }: PostFormProps) {
    const [isPending, startTransition] = useTransition();
    const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
    const [content, setContent] = useState(post?.content || "");
    const [previewSource, setPreviewSource] = useState<any>(null);
    const [previewError, setPreviewError] = useState<string | null>(null);

    const handleSubmit = (formData: FormData) => {
        startTransition(async () => {
            try {
                if (post) {
                    await updatePost(post.id, formData);
                } else {
                    await createPost(formData);
                }
            } catch (error) {
                alert("An error occurred. Please try again.");
            }
        });
    };

    const handlePreview = async () => {
        if (activeTab === "write") {
            const { mdxSource, error } = await verifyMDX(content);
            if (error) {
                setPreviewError(error);
                setPreviewSource(null);
            } else {
                setPreviewSource(mdxSource);
                setPreviewError(null);
            }
            setActiveTab("preview");
        } else {
            setActiveTab("write");
        }
    };

    return (
        <form action={handleSubmit} className="max-w-3xl space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-ash/20 pb-6">
                <h1 className="text-2xl text-bone font-light">
                    {post ? "Edit Post" : "New Post"}
                </h1>
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/posts"
                        className="text-sm text-smoke hover:text-bone transition-colors"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="px-6 py-2 bg-bone text-ink text-sm font-medium hover:bg-mist transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isPending ? "Saving..." : "Save Post"}
                    </button>
                </div>
            </div>

            {/* Fields */}
            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="title" className="block text-sm text-smoke">Title</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            defaultValue={post?.title}
                            required
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="slug" className="block text-sm text-smoke">Slug</label>
                        <input
                            type="text"
                            id="slug"
                            name="slug"
                            defaultValue={post?.slug}
                            required
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="excerpt" className="block text-sm text-smoke">Excerpt</label>
                    <textarea
                        id="excerpt"
                        name="excerpt"
                        defaultValue={post?.excerpt || ""}
                        rows={2}
                        className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors resize-none"
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between mb-2">
                        <label htmlFor="content" className="block text-sm text-smoke">
                            Content (MDX Support)
                        </label>
                        <div className="flex bg-ash/10 rounded p-1">
                            <button
                                type="button"
                                onClick={() => setActiveTab("write")}
                                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${activeTab === "write" ? "bg-bone text-ink" : "text-smoke hover:text-bone"
                                    }`}
                            >
                                Write
                            </button>
                            <button
                                type="button"
                                onClick={handlePreview}
                                className={`px-3 py-1 text-xs font-medium rounded transition-colors ${activeTab === "preview" ? "bg-bone text-ink" : "text-smoke hover:text-bone"
                                    }`}
                            >
                                Preview
                            </button>
                        </div>
                    </div>

                    {activeTab === "write" ? (
                        <textarea
                            id="content"
                            name="content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full min-h-[600px] max-h-[80vh] resize-y overflow-y-auto bg-ink border border-ash/30 p-4 text-bone font-mono text-sm focus:outline-none focus:border-bone/50 transition-colors leading-relaxed custom-scrollbar"
                            placeholder="# Write your masterpiece here..."
                        />
                    ) : (
                        <div className="w-full h-[600px] overflow-y-auto bg-ink border border-ash/30 p-6 prose prose-invert prose-sm max-w-none custom-scrollbar">
                            {previewError ? (
                                <div className="text-red-400 p-4 border border-red-500/20 bg-red-500/10 rounded">
                                    Error compiling MDX: {previewError}
                                </div>
                            ) : previewSource ? (
                                <div className="mdx-content">
                                    <MDXRemote {...previewSource} components={MDXComponents} />
                                </div>
                            ) : (
                                <div className="text-smoke italic">Loading preview...</div>
                            )}
                        </div>
                    )}
                    {/* Hidden input to ensure content is submitted even if in preview mode */}
                    <input type="hidden" name="content" value={content} />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="tags" className="block text-sm text-smoke">
                            Tags (comma separated)
                        </label>
                        <input
                            type="text"
                            id="tags"
                            name="tags"
                            defaultValue={post?.tags?.join(", ") || ""}
                            placeholder="Design, Tech, Philosophy"
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="read_time" className="block text-sm text-smoke">Read Time</label>
                        <input
                            type="text"
                            id="read_time"
                            name="read_time"
                            defaultValue={post?.read_time || "5 min"}
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-ash/20">
                    <input
                        type="checkbox"
                        id="is_published"
                        name="is_published"
                        defaultChecked={post?.is_published}
                        className="w-4 h-4 rounded border-ash/30 bg-ink focus:ring-bone/50"
                    />
                    <label htmlFor="is_published" className="text-sm text-bone">
                        Publish this post immediately
                    </label>
                </div>
            </div>
        </form>
    );
}
