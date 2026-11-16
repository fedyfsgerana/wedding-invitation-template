"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgress() {
    const progress = useScrollProgress();

    return (
        <div
            aria-hidden="true"
            className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-accent"
            style={{ transform: `scaleX(${progress})` }}
        />
    );
}
