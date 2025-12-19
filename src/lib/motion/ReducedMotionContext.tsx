"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface ReducedMotionContextType {
    reducedMotion: boolean;
}

const ReducedMotionContext = createContext<ReducedMotionContextType>({
    reducedMotion: false,
});

export function useReducedMotion(): boolean {
    const context = useContext(ReducedMotionContext);
    return context.reducedMotion;
}

interface ReducedMotionProviderProps {
    children: ReactNode;
}

export function ReducedMotionProvider({ children }: ReducedMotionProviderProps) {
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReducedMotion(mediaQuery.matches);

        const handleChange = (event: MediaQueryListEvent) => {
            setReducedMotion(event.matches);
        };

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, []);

    return (
        <ReducedMotionContext.Provider value={{ reducedMotion }}>
            {children}
        </ReducedMotionContext.Provider>
    );
}
