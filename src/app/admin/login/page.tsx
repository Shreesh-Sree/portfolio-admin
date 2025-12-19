"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticElement } from "@/components/motion/MagneticElement";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";

export default function AdminLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            // Set session timestamp for auto-logout feature
            sessionStorage.setItem("adminLoginTime", Date.now().toString());

            router.push("/admin");
            router.refresh();
        } catch (err: any) {
            setError(err.message || "Failed to login");
        } finally {
            setLoading(false);
        }
    };

    const inputClasses = `
    w-full bg-white/5 border border-white/10 rounded-lg
    py-3 px-4 text-bone placeholder-smoke
    focus:border-accent focus:outline-none focus:bg-white/10
    transition-all duration-300
    text-base
  `;

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md relative">
                <div className="absolute inset-0 bg-accent/5 blur-3xl rounded-full transform -translate-y-10" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="glass-card relative z-10 p-8 md:p-10"
                >
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-accent/20 flex items-center justify-center">
                            <FiLock className="w-8 h-8 text-accent" />
                        </div>
                        <h1 className="text-3xl font-display text-bone mb-2">Admin Access</h1>
                        <p className="text-stone">Enter Supabase credentials</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="text-xs font-mono text-stone uppercase tracking-wider mb-2 block">
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className={inputClasses}
                                disabled={loading}
                                autoFocus
                            />
                        </div>

                        <div className="relative">
                            <label className="text-xs font-mono text-stone uppercase tracking-wider mb-2 block">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className={inputClasses}
                                    disabled={loading}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-fog hover:text-accent transition-colors"
                                >
                                    {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="text-red-400 text-sm overflow-hidden text-center"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="pt-2">
                            <MagneticElement strength={0.2}>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`
                    w-full py-4 rounded-lg
                    bg-accent/20 border border-accent/30
                    text-bone font-medium
                    hover:bg-accent/30 hover:border-accent/50
                    transition-all duration-300
                    disabled:opacity-50 disabled:cursor-not-allowed
                  `}
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="w-4 h-4 border-2 border-accent/50 border-t-accent rounded-full animate-spin" />
                                            Authenticating...
                                        </span>
                                    ) : (
                                        "Sign In"
                                    )}
                                </button>
                            </MagneticElement>
                        </div>
                    </form>

                    <div className="text-center mt-6">
                        <a
                            href="/"
                            className="text-smoke text-sm hover:text-accent transition-colors"
                        >
                            ← Back to site
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

