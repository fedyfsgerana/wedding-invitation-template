"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function BackToTop() {
    const visible = useScrollProgress() > 0.08;

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    aria-label="Kembali ke atas"
                    className="fixed right-3 bottom-32 z-40 flex size-10 items-center justify-center rounded-full border border-gold/60 bg-maroon-dark/90 text-gold shadow-lg shadow-black/40 backdrop-blur-md transition hover:bg-gold hover:text-maroon-dark sm:right-6"
                >
                    <ArrowUp className="size-4.5" aria-hidden="true" />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
