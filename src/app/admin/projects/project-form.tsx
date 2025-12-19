"use client";

import { useTransition } from "react";
import Link from "next/link";
import { Project } from "@/lib/supabase/types";
import { createProject, updateProject } from "../actions";

interface ProjectFormProps {
    project?: Project;
}

export default function ProjectForm({ project }: ProjectFormProps) {
    const [isPending, startTransition] = useTransition();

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

    return (
        <form action={handleSubmit} className="max-w-3xl space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-ash/20 pb-6">
                <h1 className="text-2xl text-bone font-light">
                    {project ? "Edit Project" : "New Project"}
                </h1>
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/projects"
                        className="text-sm text-smoke hover:text-bone transition-colors"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="px-6 py-2 bg-bone text-ink text-sm font-medium hover:bg-mist transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isPending ? "Saving..." : "Save Project"}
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
                            defaultValue={project?.title}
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
                            defaultValue={project?.slug}
                            required
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="subtitle" className="block text-sm text-smoke">Subtitle</label>
                    <input
                        type="text"
                        id="subtitle"
                        name="subtitle"
                        defaultValue={project?.subtitle || ""}
                        className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="description" className="block text-sm text-smoke">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        defaultValue={project?.description || ""}
                        rows={3}
                        className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors resize-none"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="content" className="block text-sm text-smoke">
                        Content (MDX Support)
                    </label>
                    <textarea
                        id="content"
                        name="content"
                        defaultValue={project?.content || ""}
                        rows={10}
                        className="w-full bg-ink border border-ash/30 p-3 text-bone font-mono text-sm focus:outline-none focus:border-bone/50 transition-colors"
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="skills" className="block text-sm text-smoke">
                            Skills (comma separated)
                        </label>
                        <input
                            type="text"
                            id="skills"
                            name="skills"
                            defaultValue={project?.skills?.join(", ") || ""}
                            placeholder="React, TypeScript, Next.js"
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="year" className="block text-sm text-smoke">Year</label>
                        <input
                            type="text"
                            id="year"
                            name="year"
                            defaultValue={project?.year || new Date().getFullYear().toString()}
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="live_url" className="block text-sm text-smoke">Live URL</label>
                        <input
                            type="url"
                            id="live_url"
                            name="live_url"
                            defaultValue={project?.live_url || ""}
                            placeholder="https://..."
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="github_url" className="block text-sm text-smoke">GitHub URL</label>
                        <input
                            type="url"
                            id="github_url"
                            name="github_url"
                            defaultValue={project?.github_url || ""}
                            placeholder="https://github.com/..."
                            className="w-full bg-ink border border-ash/30 p-3 text-bone focus:outline-none focus:border-bone/50 transition-colors"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="developers" className="block text-sm text-smoke">
                        Developers (JSON: {`[{"name": "Name", "linkedin": "url"}]`})
                    </label>
                    <textarea
                        id="developers"
                        name="developers"
                        defaultValue={project?.developers ? JSON.stringify(project.developers, null, 2) : ""}
                        rows={4}
                        placeholder={`[\n  {\n    "name": "Jane Doe",\n    "linkedin": "https://linkedin.com/in/janedoe"\n  }\n]`}
                        className="w-full bg-ink border border-ash/30 p-3 text-bone font-mono text-xs focus:outline-none focus:border-bone/50 transition-colors"
                    />
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-ash/20">
                    <input
                        type="checkbox"
                        id="is_published"
                        name="is_published"
                        defaultChecked={project?.is_published}
                        className="w-4 h-4 rounded border-ash/30 bg-ink focus:ring-bone/50"
                    />
                    <label htmlFor="is_published" className="text-sm text-bone">
                        Publish this project immediately
                    </label>
                </div>
            </div>
        </form>
    );
}
