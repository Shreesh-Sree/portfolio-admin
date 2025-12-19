"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

interface LoaderContextType {
    isLoading: boolean;
    triggerLoading: (minDuration?: number) => Promise<void>;
    setIsLoading: (loading: boolean) => void;
}

const LoaderContext = createContext<LoaderContextType | undefined>(undefined);

export function LoaderProvider({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true); // Start loading initially

    // Initial load effect - fixed 1s beat
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const triggerLoading = useCallback(async (minDuration = 500) => {
        setIsLoading(true);
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                setIsLoading(false);
                resolve();
            }, minDuration);
        });
    }, []);

    return (
        <LoaderContext.Provider value={{ isLoading, triggerLoading, setIsLoading }}>
            {children}
        </LoaderContext.Provider>
    );
}

export function useLoader() {
    const context = useContext(LoaderContext);
    if (context === undefined) {
        throw new Error("useLoader must be used within a LoaderProvider");
    }
    return context;
}
