"use client";

import { useState, useTransition } from "react";
import { updateSocialLinks, ActionResult } from "./actions";
import { FiSave, FiGithub, FiLinkedin, FiMail, FiInstagram, FiCheck, FiX, FiLoader } from "react-icons/fi";
// Removed broken import
export interface SocialLinks {
    email: string;
    github: string;
    linkedin: string;
    instagram: string;
}

interface SettingsFormProps {
    initialData: SocialLinks;
}

export default function SettingsForm({ initialData }: SettingsFormProps) {
    const [isPending, startTransition] = useTransition();
    const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

    async function handleSubmit(formData: FormData) {
        startTransition(async () => {
            const result = await updateSocialLinks(formData);

            setToast({
                type: result.success ? "success" : "error",
                message: result.message
            });

            // Auto-dismiss toast after 4 seconds
            setTimeout(() => setToast(null), 4000);
        });
    }

    return (
        <div className="relative">
            {/* Toast Notification */}
            {toast && (
                <div
                    className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg transition-all duration-300 ${toast.type === "success"
                        ? "bg-green-500/20 border border-green-500/40 text-green-300"
                        : "bg-red-500/20 border border-red-500/40 text-red-300"
                        }`}
                >
                    {toast.type === "success" ? (
                        <FiCheck className="text-lg" />
                    ) : (
                        <FiX className="text-lg" />
                    )}
                    <span>{toast.message}</span>
                    <button
                        onClick={() => setToast(null)}
                        className="ml-2 opacity-60 hover:opacity-100"
                    >
                        <FiX />
                    </button>
                </div>
            )}

            <form action={handleSubmit} className="space-y-6 max-w-xl">
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-mono text-stone uppercase mb-2">Email (mailto: link)</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-smoke"><FiMail /></span>
                            <input
                                name="email"
                                defaultValue={initialData.email}
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-bone focus:border-accent focus:outline-none focus:bg-white/10 transition-all"
                                placeholder="mailto:hello@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-mono text-stone uppercase mb-2">GitHub URL</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-smoke"><FiGithub /></span>
                            <input
                                name="github"
                                defaultValue={initialData.github}
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-bone focus:border-accent focus:outline-none focus:bg-white/10 transition-all"
                                placeholder="https://github.com/..."
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-mono text-stone uppercase mb-2">LinkedIn URL</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-smoke"><FiLinkedin /></span>
                            <input
                                name="linkedin"
                                defaultValue={initialData.linkedin}
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-bone focus:border-accent focus:outline-none focus:bg-white/10 transition-all"
                                placeholder="https://linkedin.com/..."
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-mono text-stone uppercase mb-2">Instagram URL</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-smoke"><FiInstagram /></span>
                            <input
                                name="instagram"
                                defaultValue={initialData.instagram}
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-bone focus:border-accent focus:outline-none focus:bg-white/10 transition-all"
                                placeholder="https://instagram.com/..."
                            />
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={isPending}
                        className="glass-button glass-button-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {isPending ? (
                            <>
                                <FiLoader className="animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <FiSave /> Save Changes
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
