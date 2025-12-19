"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/lib/ThemeContext";

export function SyntaxHighlightTheme() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Default to dark logic during SSR/hydration to avoid flicker if possible, 
    // or just render nothing until mounted. 
    // Since this is a simple link stylesheet, we can try to render it.
    // However, if we render different things on server vs client we get hydration mismatch.
    // We should only render after mount.

    if (!mounted) return null;

    const themeFile = theme === "light" ? "atom-one-light.css" : "atom-one-dark.css";

    return (
        <link
            rel="stylesheet"
            href={`/styles/${themeFile}`}
        />
    );
}
