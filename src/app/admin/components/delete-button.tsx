"use client";

import { useTransition } from "react";
import { FiTrash2 } from "react-icons/fi";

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
                className="group flex items-center gap-2 px-3 py-1.5 
                           bg-red-500/5 border border-red-500/20
                           hover:bg-red-500/20 hover:border-red-500/50 
                           text-red-400 font-mono text-[10px] uppercase tracking-wider
                           transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Delete"
            >
                {isPending ? (
                    <span className="animate-pulse">...</span>
                ) : (
                    <>
                        <FiTrash2 className="w-3 h-3 group-hover:scale-110 transition-transform" />
                        <span className="hidden sm:inline">Delete</span>
                    </>
                )}
            </button>
        </form>
    );
}
