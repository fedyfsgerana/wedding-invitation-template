"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function BackToTop() {
    const visible = useScrollProgress() > 0.15;

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label="Kembali ke atas"
                    className="fixed right-4 bottom-52 z-40 flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-black/10 transition hover:scale-105"
                >
                    <ArrowUp className="size-5" aria-hidden="true" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
