"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticElement } from "@/components/motion/MagneticElement";
import { useReducedMotion } from "@/lib/motion/ReducedMotionContext";
import { SPRING_CONFIG } from "@/lib/motion/config";

interface ContactFormProps {
    className?: string;
}

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm({ className = "" }: ContactFormProps) {
    const [formState, setFormState] = useState<FormState>("idle");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const reducedMotion = useReducedMotion();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setFormState("submitting");

        try {
            // Using Web3Forms - free form service
            // Replace YOUR_ACCESS_KEY with your Web3Forms access key from https://web3forms.com/
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY",
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    from_name: "Portfolio Contact",
                }),
            });

            const result = await response.json();

            if (result.success) {
                setFormState("success");
                setFormData({ name: "", email: "", message: "" });
            } else {
                setFormState("error");
            }
        } catch {
            setFormState("error");
        }
    };

    const inputClasses = "w-full bg-transparent border-b border-ash/50 py-3 px-0 text-bone placeholder-smoke/50 focus:border-accent focus:outline-none transition-colors duration-300 text-base md:text-lg";

    const labelClasses = "text-smoke text-xs font-mono tracking-wider mb-2 block";

    return (
        <div className={`${className}`}>
            <AnimatePresence mode="wait">
                {formState === "success" ? (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center py-12"
                    >
                        <motion.div
                            className="text-4xl mb-4"
                            animate={reducedMotion ? {} : { scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.5 }}
                        >
                            ✓
                        </motion.div>
                        <p className="text-bone text-xl font-light mb-2">Message sent.</p>
                        <p className="text-stone text-sm">I'll get back to you soon.</p>
                        <button
                            onClick={() => setFormState("idle")}
                            className="mt-6 text-fog hover:text-bone transition-colors text-sm"
                        >
                            Send another →
                        </button>
                    </motion.div>
                ) : (
                    <motion.form
                        key="form"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-8"
                    >
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className={labelClasses}>
                                name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="What should I call you?"
                                className={inputClasses}
                                disabled={formState === "submitting"}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className={labelClasses}>
                                email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="Where can I reach you?"
                                className={inputClasses}
                                disabled={formState === "submitting"}
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label htmlFor="message" className={labelClasses}>
                                message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={4}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="What's on your mind?"
                                className={`${inputClasses} resize-none`}
                                disabled={formState === "submitting"}
                            />
                        </div>

                        {/* Error message */}
                        {formState === "error" && (
                            <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-400 text-sm"
                            >
                                Something went wrong. Please try again or email directly.
                            </motion.p>
                        )}

                        {/* Submit */}
                        <div className="pt-4">
                            <MagneticElement strength={0.15}>
                                <motion.button
                                    type="submit"
                                    disabled={formState === "submitting"}
                                    className="relative px-8 py-4 w-full sm:w-auto backdrop-blur-md bg-accent/10 border border-accent/30 text-bone font-light text-base shadow-[inset_0_0_20px_rgba(193,95,60,0.1)] hover:bg-accent/20 hover:border-accent/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden rounded-full"
                                    whileHover={reducedMotion ? {} : { scale: 1.02 }}
                                    whileTap={reducedMotion ? {} : { scale: 0.98 }}
                                >
                                    <span className={formState === "submitting" ? "opacity-0" : ""}>
                                        Send message
                                    </span>

                                    {formState === "submitting" && (
                                        <motion.span
                                            className="absolute inset-0 flex items-center justify-center"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                        >
                                            <motion.span
                                                className="w-5 h-5 border-2 border-ink border-t-transparent rounded-full"
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            />
                                        </motion.span>
                                    )}
                                </motion.button>
                            </MagneticElement>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>
        </div>
    );
}
