"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { FiLock, FiArrowRight, FiActivity } from "react-icons/fi";

const TypewriterText = ({ text, delay = 0, className = "" }: { text: string, delay?: number, className?: string }) => {
    const chars = text.split("");
    return (
        <span className={className}>
            {chars.map((char, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: delay + i * 0.05 }}
                >
                    {char}
                </motion.span>
            ))}
        </span>
    );
};

export default function AdminLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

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
            sessionStorage.setItem("adminLoginTime", Date.now().toString());
            router.push("/admin");
            router.refresh();
        } catch (err: any) {
            setError(err.message || "Access Denied");
        } finally {
            setLoading(false);
        }
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center relative overflow-hidden font-mono selection:bg-accent selection:text-white">
            
            {/* Technical Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_40%,rgba(0,0,0,0),#050505)] pointer-events-none" />

            {/* Scanning Line Animation */}
            <motion.div
                initial={{ top: "-10%" }}
                animate={{ top: "110%" }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[2px] bg-accent/20 z-0 pointer-events-none shadow-[0_0_20px_rgba(193,95,60,0.2)]"
            />

            <div className="w-full max-w-md relative z-10 px-6">
                
                {/* Header Section */}
                <div className="mb-12 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 text-accent/50 text-xs tracking-[0.3em] uppercase mb-4"
                    >
                        <FiActivity className="w-3 h-3" />
                        <span>Generic System Interface</span>
                    </motion.div>
                    
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
                        <span className="font-doto text-accent">ROOT</span>_ACCESS
                    </h1>
                     <div className="h-px w-24 bg-gradient-to-r from-transparent via-accent/50 to-transparent mx-auto" />
                </div>

                {/* Login Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative"
                >
                    {/* Decorative bracket borders */}
                    <div className="absolute -top-4 -left-4 w-8 h-8 border-t border-l border-white/20" />
                    <div className="absolute -top-4 -right-4 w-8 h-8 border-t border-r border-white/20" />
                    <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b border-l border-white/20" />
                    <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b border-r border-white/20" />

                    <form onSubmit={handleLogin} className="space-y-6 bg-white/5 backdrop-blur-md p-8 border border-white/10">
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-stone">Identity</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-black/50 border-b border-white/20 px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors font-mono text-sm"
                                placeholder="USR_ID"
                            />
                        </div>

                         <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-stone">Credentials</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-black/50 border-b border-white/20 px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors font-mono text-sm"
                                placeholder="PASS_KEY"
                            />
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="text-red-500 text-xs font-mono text-center bg-red-500/10 py-2 border border-red-500/20"
                                >
                                    ⚠ {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full group relative overflow-hidden bg-white text-black py-4 font-bold uppercase tracking-[0.2em] text-xs hover:bg-accent hover:text-white transition-all duration-300"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {loading ? "Authenticating..." : "Initialize Session"}
                                {!loading && <FiArrowRight className="group-hover:translate-x-1 transition-transform" />}
                            </span>
                            {/* Hover slide effect */}
                            <div className="absolute top-0 left-0 w-full h-full bg-accent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0" />
                        </button>
                    </form>
                </motion.div>

                <div className="mt-8 text-center">
                     <p className="text-[10px] text-white/30 tracking-[0.2em]">
                        SECURE CONNECTION ESTABLISHED
                    </p>
                </div>
            </div>
        </div>
    );
}
