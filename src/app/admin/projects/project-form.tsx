"use client";

import { useTransition, useState } from "react";
import Link from "next/link";
import { Project } from "@/lib/supabase/types";
import { createProject, updateProject, verifyMDX } from "../actions";
import { MDXRemote } from "next-mdx-remote";
import { MDXComponents } from "@/components/mdx/MDXComponents";
import "highlight.js/styles/atom-one-dark.css";
import { FiSave, FiX, FiFolder, FiEye, FiEdit2 } from "react-icons/fi";

interface ProjectFormProps {
    project?: Project;
}

export default function ProjectForm({ project }: ProjectFormProps) {
    const [isPending, startTransition] = useTransition();
    const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
    const [content, setContent] = useState(project?.content || "");
    const [previewSource, setPreviewSource] = useState<any>(null);
    const [previewError, setPreviewError] = useState<string | null>(null);

    const handleSubmit = (formData: FormData) => {
        startTransition(async () => {
            try {
                if (project) {
                    await updateProject(project.id, formData);
                } else {
                    await createProject(formData);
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
                        <FiFolder />
                        <span>Module_Configurator_v2.0</span>
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tight">
                        {project ? "EDIT_PROJECT_MODULE" : "INITIALIZE_PROJECT_MODULE"}
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/projects"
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
                        <span>{isPending ? "Saving..." : "Deploy Module"}</span>
                    </button>
                </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="space-y-6 bg-white/5 border border-white/10 p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="title" className={labelClass}>Module_Name</label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    defaultValue={project?.title}
                                    required
                                    className={inputClass}
                                    placeholder="Project Title"
                                />
                            </div>
                            <div>
                                <label htmlFor="subtitle" className={labelClass}>Subtitle_Tag</label>
                                <input
                                    type="text"
                                    id="subtitle"
                                    name="subtitle"
                                    defaultValue={project?.subtitle || ""}
                                    className={inputClass}
                                    placeholder="Brief tagline"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="description" className={labelClass}>System_Description</label>
                            <textarea
                                id="description"
                                name="description"
                                defaultValue={project?.description || ""}
                                rows={3}
                                className={inputClass}
                                placeholder="Overview of the module..."
                            />
                        </div>

                         <div>
                            <div className="flex items-center justify-between mb-4">
                                <label htmlFor="content" className={labelClass}>
                                    Detailed_Documentation [MDX_ENABLED]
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
                                    placeholder="# System Documentation..."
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
                            <input type="hidden" name="content" value={content} />
                        </div>
                    </div>
                </div>

                {/* Sidebar Metadata */}
                <div className="space-y-6">
                     <div className="bg-white/5 border border-white/10 p-6 space-y-6 sticky top-6">
                        <h3 className="text-white font-mono text-xs uppercase tracking-widest border-b border-white/10 pb-4 mb-6">
                            Config_Parameters
                        </h3>

                        <div>
                            <label htmlFor="slug" className={labelClass}>URL_Slug</label>
                            <input
                                type="text"
                                id="slug"
                                name="slug"
                                defaultValue={project?.slug}
                                required
                                className={inputClass}
                            />
                        </div>

                         <div>
                            <label htmlFor="skills" className={labelClass}>Tech_Stack_Array</label>
                            <input
                                type="text"
                                id="skills"
                                name="skills"
                                defaultValue={project?.skills?.join(", ") || ""}
                                placeholder="React, Next.js"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="year" className={labelClass}>Dev_Year</label>
                            <input
                                type="text"
                                id="year"
                                name="year"
                                defaultValue={project?.year || new Date().getFullYear().toString()}
                                className={inputClass}
                            />
                        </div>

                         <div>
                            <label htmlFor="live_url" className={labelClass}>Live_Deployment</label>
                            <input
                                type="url"
                                id="live_url"
                                name="live_url"
                                defaultValue={project?.live_url || ""}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="github_url" className={labelClass}>Repo_Link</label>
                            <input
                                type="url"
                                id="github_url"
                                name="github_url"
                                defaultValue={project?.github_url || ""}
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="developers" className={labelClass}>
                                Contributors_JSON
                            </label>
                            <textarea
                                id="developers"
                                name="developers"
                                defaultValue={project?.developers ? JSON.stringify(project.developers, null, 2) : ""}
                                rows={4}
                                placeholder={`[\n  {\n    "name": "Dev Name",\n    "linkedin": "url"\n  }\n]`}
                                className={inputClass + " font-mono text-xs"}
                            />
                        </div>

                        <div className="pt-6 border-t border-white/10">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        id="is_published"
                                        name="is_published"
                                        defaultChecked={project?.is_published}
                                        className="peer sr-only"
                                    />
                                    <div className="w-10 h-6 bg-white/10 rounded-full peer-checked:bg-green-500/20 transition-colors"></div>
                                    <div className="absolute left-1 top-1 w-4 h-4 bg-white/30 rounded-full peer-checked:bg-green-500 peer-checked:translate-x-4 transition-all"></div>
                                </div>
                                <span className={labelClass + " mb-0 cursor-pointer group-hover:text-white transition-colors"}>
                                    Set_Active_Status
                                </span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
