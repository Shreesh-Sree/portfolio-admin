"use client";

import { useTransition, useState } from "react";
import Link from "next/link";
import { Post } from "@/lib/supabase/types";
import { createPost, updatePost, verifyMDX } from "../actions";
import { MDXRemote } from "next-mdx-remote";
import { MDXComponents } from "@/components/mdx/MDXComponents";
import "highlight.js/styles/atom-one-dark.css";
import { FiSave, FiX, FiFileText, FiEye, FiEdit2 } from "react-icons/fi";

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

    // Shared input class
    const inputClass = "w-full bg-black/50 border border-white/10 p-4 text-white font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors placeholder-white/20";
    const labelClass = "block text-[10px] text-accent uppercase tracking-widest font-mono mb-2";

    return (
        <form action={handleSubmit} className="max-w-5xl mx-auto space-y-8 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6">
                <div>
                     <div className="flex items-center gap-2 text-white/40 text-xs font-mono mb-2 tracking-widest uppercase">
                        <FiFileText />
                        <span>Log_Editor_Module_v2.0</span>
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tight">
                        {post ? "EDIT_LOG_ENTRY" : "COMPOSE_NEW_LOG"}
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/posts"
                        className="group flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-widest text-white/50 hover:text-white transition-colors"
                    >
                        <FiX />
                        <span>Abort</span>
                    </Link>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="flex items-center gap-2 px-6 py-3 bg-white text-black hover:bg-accent hover:text-white transition-all duration-300 font-mono text-xs uppercase tracking-widest font-bold disabled:opacity-50"
                    >
                        <FiSave />
                        <span>{isPending ? "Saving..." : "Save Entry"}</span>
                    </button>
                </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="space-y-6 bg-white/5 border border-white/10 p-6">
                        <div>
                            <label htmlFor="title" className={labelClass}>Entry_Title</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                defaultValue={post?.title}
                                required
                                className={inputClass}
                                placeholder="Enter log title..."
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="excerpt" className={labelClass}>Brief_Summary</label>
                            <textarea
                                id="excerpt"
                                name="excerpt"
                                defaultValue={post?.excerpt || ""}
                                rows={3}
                                className={inputClass}
                                placeholder="Short description for the registry..."
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <label htmlFor="content" className={labelClass}>
                                    Log_Content [MDX_ENABLED]
                                </label>
                                <div className="flex bg-black/50 border border-white/10 rounded-sm p-1">
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab("write")}
                                        className={`flex items-center gap-2 px-4 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-colors ${activeTab === "write" ? "bg-white text-black" : "text-white/50 hover:text-white"
                                            }`}
                                    >
                                        <FiEdit2 className="w-3 h-3" />
                                        Write
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handlePreview}
                                        className={`flex items-center gap-2 px-4 py-1.5 text-[10px] font-mono uppercase tracking-wider transition-colors ${activeTab === "preview" ? "bg-white text-black" : "text-white/50 hover:text-white"
                                            }`}
                                    >
                                        <FiEye className="w-3 h-3" />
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
                                    className="w-full min-h-[600px] max-h-[80vh] resize-y bg-black/50 border border-white/10 p-6 text-white/90 font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors leading-relaxed custom-scrollbar"
                                    placeholder="# Begin log transmission..."
                                />
                            ) : (
                                <div className="w-full min-h-[600px] max-h-[80vh] overflow-y-auto bg-black/50 border border-white/10 p-8 prose prose-invert prose-sm max-w-none custom-scrollbar">
                                    {previewError ? (
                                        <div className="text-red-400 p-4 border border-red-500/20 bg-red-500/10 font-mono text-xs">
                                            ERROR_COMPILING_MDX: {previewError}
                                        </div>
                                    ) : previewSource ? (
                                        <div className="mdx-content">
                                            <MDXRemote {...previewSource} components={MDXComponents} />
                                        </div>
                                    ) : (
                                        <div className="text-white/30 font-mono text-xs uppercase tracking-widest text-center py-20">
                                            // INITIALIZING PREVIEW SEQUENCE...
                                        </div>
                                    )}
                                </div>
                            )}
                            {/* Hidden input to ensure content is submitted even if in preview mode */}
                            <input type="hidden" name="content" value={content} />
                        </div>
                    </div>
                </div>

                {/* Sidebar Metadata */}
                <div className="space-y-6">
                    <div className="bg-white/5 border border-white/10 p-6 space-y-6 sticky top-6">
                         <h3 className="text-white font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-4 mb-6">
                            Meta_Parameters
                        </h3>

                        <div>
                            <label htmlFor="slug" className={labelClass}>URL_Slug</label>
                            <input
                                type="text"
                                id="slug"
                                name="slug"
                                defaultValue={post?.slug}
                                required
                                className={inputClass}
                                placeholder="my-post-slug"
                            />
                        </div>

                         <div>
                            <label htmlFor="tags" className={labelClass}>Tags_Array</label>
                            <input
                                type="text"
                                id="tags"
                                name="tags"
                                defaultValue={post?.tags?.join(", ") || ""}
                                placeholder="Design, Tech, AI"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="read_time" className={labelClass}>Est_Read_Time</label>
                            <input
                                type="text"
                                id="read_time"
                                name="read_time"
                                defaultValue={post?.read_time || "5 min"}
                                className={inputClass}
                            />
                        </div>

                        <div className="pt-6 border-t border-white/10">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        id="is_published"
                                        name="is_published"
                                        defaultChecked={post?.is_published}
                                        className="peer sr-only"
                                    />
                                    <div className="w-10 h-6 bg-white/10 rounded-full peer-checked:bg-green-500/20 transition-colors"></div>
                                    <div className="absolute left-1 top-1 w-4 h-4 bg-white/30 rounded-full peer-checked:bg-green-500 peer-checked:translate-x-4 transition-all"></div>
                                </div>
                                <span className={labelClass + " mb-0 cursor-pointer group-hover:text-white transition-colors"}>
                                    Publish_Immediate
                                </span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
