"use client";

import { useState, useRef, useEffect } from "react";
import { FiCopy, FiCheck } from "react-icons/fi";
import { Reveal } from "@/components/layout";

export const CodeBlock = ({ children, ...props }: any) => {
    const [isCopied, setIsCopied] = useState(false);
    const preRef = useRef<HTMLPreElement>(null);

    // Attempt to extract language from various sources
    const [language, setLanguage] = useState("CODE");

    // Extract language from a class string
    const extractLang = (cls: string) => {
        const match = /(?:language|lang)-(\w+)/i.exec(cls);
        if (match) return match[1].toUpperCase();

        // Fallback for standalone hljs classes
        const commonLangs = ['JAVASCRIPT', 'TYPESCRIPT', 'PYTHON', 'CSS', 'HTML', 'BASH', 'JSON', 'SQL', 'GO', 'RUST', 'JAVA', 'TS', 'JS', 'PY'];
        const found = cls.toUpperCase().split(/\s+/).find(c => commonLangs.includes(c));
        return found || null;
    };

    useEffect(() => {
        // 1. Try props extraction first
        let detected = null;
        if (props.className) detected = extractLang(props.className);

        if (!detected) {
            const codeChild = Array.isArray(children) ? children.find((c: any) => c?.props?.className) : children;
            if (codeChild?.props?.className) {
                detected = extractLang(codeChild.props.className);
            }
        }

        // 2. Client-side fallback: Inspect the DOM node classes
        if (!detected && preRef.current) {
            // Check the pre tag itself
            detected = extractLang(preRef.current.className);

            // Check the code tag inside
            const codeTag = preRef.current.querySelector('code');
            if (!detected && codeTag) {
                detected = extractLang(codeTag.className);
            }
        }

        if (detected) setLanguage(detected);
    }, [children, props.className]);

    const handleCopy = async () => {
        if (!preRef.current) return;

        // Get text content from the DOM node
        const text = preRef.current.innerText;

        try {
            await navigator.clipboard.writeText(text);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <Reveal mode="slide" direction="up">
            <div className="my-8 rounded-lg overflow-hidden border border-white/10 bg-ash shadow-2xl group">
                <div className="flex items-center justify-between px-4 py-2 bg-charcoal/10 border-b border-white/5">
                    <span className="text-xs font-mono text-bone/50 tracking-wider">
                        {language}
                    </span>
                    <button
                        onClick={handleCopy}
                        aria-label="Copy code"
                        className={`flex items-center gap-2 text-xs transition-all duration-300 ${isCopied ? "text-green-400" : "text-bone/50 hover:text-accent"
                            }`}
                    >
                        {isCopied ? (
                            <FiCheck className="w-3.5 h-3.5" />
                        ) : (
                            <FiCopy className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                        )}
                        <span className="font-medium">{isCopied ? "Copied!" : "Copy"}</span>
                    </button>
                </div>
                {/* The 'pre' tag here receives the props passed by MDX to the original pre */}
                <pre
                    ref={preRef}
                    {...props}
                    className="p-4 overflow-x-auto custom-scrollbar font-mono text-sm text-bone/90 m-0"
                >
                    {children}
                </pre>
            </div>
        </Reveal>
    );
};
