"use client";

import { useState, useTransition } from "react";
import { updateSocialLinks } from "./actions";
import { FiSave, FiGithub, FiLinkedin, FiMail, FiInstagram, FiCheck, FiX, FiLoader } from "react-icons/fi";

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

            setTimeout(() => setToast(null), 4000);
        });
    }

    // Shared input class
    const inputClass = "w-full bg-black/50 border border-white/10 p-3 pl-12 text-white font-mono text-sm focus:outline-none focus:border-accent/50 transition-colors placeholder-white/20";
    const labelClass = "block text-[10px] text-accent uppercase tracking-widest font-mono mb-2";
    const iconClass = "absolute left-4 top-[38px] text-white/40";

    return (
        <div className="relative">
            {/* Toast Notification */}
            {toast && (
                <div
                    className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-6 py-4 border font-mono text-xs uppercase tracking-wider ${toast.type === "success"
                        ? "bg-green-500/10 border-green-500/30 text-green-400"
                        : "bg-red-500/10 border-red-500/30 text-red-400"
                        }`}
                >
                    {toast.type === "success" ? <FiCheck /> : <FiX />}
                    <span>{toast.message}</span>
                </div>
            )}

            <form action={handleSubmit} className="space-y-6 max-w-xl">
                <div className="space-y-6">
                    <div className="relative group">
                        <label className={labelClass}>Email_Protocol (mailto)</label>
                        <FiMail className={iconClass + " group-focus-within:text-accent transition-colors"} />
                        <input
                            name="email"
                            defaultValue={initialData.email}
                            required
                            className={inputClass}
                            placeholder="mailto:..."
                        />
                    </div>

                    <div className="relative group">
                        <label className={labelClass}>GitHub_Repository</label>
                         <FiGithub className={iconClass + " group-focus-within:text-accent transition-colors"} />
                        <input
                            name="github"
                            defaultValue={initialData.github}
                            required
                            className={inputClass}
                            placeholder="https://github.com/..."
                        />
                    </div>

                    <div className="relative group">
                        <label className={labelClass}>LinkedIn_Profile</label>
                        <FiLinkedin className={iconClass + " group-focus-within:text-accent transition-colors"} />
                        <input
                            name="linkedin"
                            defaultValue={initialData.linkedin}
                            required
                            className={inputClass}
                            placeholder="https://linkedin.com/..."
                        />
                    </div>

                    <div className="relative group">
                        <label className={labelClass}>Instagram_Feed</label>
                        <FiInstagram className={iconClass + " group-focus-within:text-accent transition-colors"} />
                        <input
                            name="instagram"
                            defaultValue={initialData.instagram}
                            required
                            className={inputClass}
                            placeholder="https://instagram.com/..."
                        />
                    </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                    <button
                        type="submit"
                        disabled={isPending}
                        className="flex items-center gap-2 px-6 py-3 bg-white text-black hover:bg-accent hover:text-white transition-all duration-300 font-mono text-xs uppercase tracking-widest font-bold disabled:opacity-50"
                    >
                         {isPending ? (
                            <>
                                <FiLoader className="animate-spin" />
                                <span>Updating...</span>
                            </>
                        ) : (
                            <>
                                <FiSave />
                                <span>Save Configuration</span>
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
