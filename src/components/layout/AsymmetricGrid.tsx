"use client";

import { ReactNode } from "react";

interface AsymmetricGridProps {
    children: ReactNode;
    /** Grid variant */
    variant?: "default" | "reverse" | "editorial" | "triple";
    /** Gap size */
    gap?: "sm" | "md" | "lg" | "xl";
    /** Additional className */
    className?: string;
    /** Apply offset to specific children */
    offsetChildren?: number[];
}

/**
 * AsymmetricGrid - Non-uniform grid with editorial feel
 * Intentionally unbalanced columns and rhythm
 */
export function AsymmetricGrid({
    children,
    variant = "default",
    gap = "md",
    className = "",
}: AsymmetricGridProps) {
    const gapClasses = {
        sm: "gap-4 md:gap-6",
        md: "gap-6 md:gap-8",
        lg: "gap-8 md:gap-12",
        xl: "gap-12 md:gap-16",
    };

    const variantClasses = {
        default: "grid-asymmetric",
        reverse: "grid-asymmetric grid-asymmetric-reverse",
        editorial: "grid-asymmetric grid-asymmetric-editorial",
        triple: "grid-asymmetric grid-asymmetric-3",
    };

    return (
        <div className={`grid ${gapClasses[gap]} ${variantClasses[variant]} ${className}`}>
            {children}
        </div>
    );
}

interface GridItemProps {
    children: ReactNode;
    /** Offset direction */
    offset?: "left" | "right" | "top" | "bottom" | "none";
    /** Offset amount */
    offsetAmount?: "sm" | "md" | "lg";
    /** Span columns */
    span?: 1 | 2 | 3 | "full";
    /** Additional className */
    className?: string;
}

/**
 * GridItem - Individual grid cell with offset support
 */
export function GridItem({
    children,
    offset = "none",
    offsetAmount = "md",
    span = 1,
    className = "",
}: GridItemProps) {
    const offsetClasses = {
        none: "",
        left: {
            sm: "md:-ml-4 lg:-ml-8",
            md: "md:-ml-8 lg:-ml-16",
            lg: "md:-ml-16 lg:-ml-24",
        },
        right: {
            sm: "md:-mr-4 lg:-mr-8",
            md: "md:-mr-8 lg:-mr-16",
            lg: "md:-mr-16 lg:-mr-24",
        },
        top: {
            sm: "md:-mt-4 lg:-mt-8",
            md: "md:-mt-8 lg:-mt-16",
            lg: "md:-mt-16 lg:-mt-24",
        },
        bottom: {
            sm: "md:-mb-4 lg:-mb-8",
            md: "md:-mb-8 lg:-mb-16",
            lg: "md:-mb-16 lg:-mb-24",
        },
    };

    const spanClasses = {
        1: "",
        2: "md:col-span-2",
        3: "md:col-span-3",
        full: "col-span-full",
    };

    const offsetClass = offset === "none"
        ? ""
        : offsetClasses[offset][offsetAmount];

    return (
        <div className={`${spanClasses[span]} ${offsetClass} ${className}`}>
            {children}
        </div>
    );
}
