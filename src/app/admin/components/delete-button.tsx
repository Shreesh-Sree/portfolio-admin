"use client";

import { useTransition } from "react";

interface DeleteButtonProps {
    onDelete: () => Promise<void>;
    resourceName?: string;
}

export function DeleteButton({ onDelete, resourceName = "item" }: DeleteButtonProps) {
    const [isPending, startTransition] = useTransition();

    return (
        <form action={() => {
            if (confirm(`Are you sure you want to delete this ${resourceName}?`)) {
                startTransition(async () => {
                    await onDelete();
                });
            }
        }}>
            <button
                type="submit"
                disabled={isPending}
                className="px-3 py-1.5 rounded-lg text-xs font-medium 
                           text-red-400 bg-red-500/10 border border-red-500/20
                           hover:bg-red-500/20 hover:border-red-500/40 hover:text-red-300
                           transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isPending ? "..." : "Delete"}
            </button>
        </form>
    );
}
