"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

export function LoadingScreen() {
    const [first, second] = getOrderedCouple(weddingData.couple);
    const reduceMotion = useReducedMotion();
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const controls = animate(0, 100, {
            duration: reduceMotion ? 0.3 : 1.2,
            ease: "easeInOut",
            onUpdate: (value) => setProgress(Math.round(value)),
            onComplete: () => setVisible(false),
        });
        return () => controls.stop();
    }, [reduceMotion]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    role="status"
                    aria-live="polite"
                    aria-label="Memuat undangan"
                    className="fixed inset-0 z-80 flex flex-col items-center justify-center bg-background px-6 text-center"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <p className="text-gold-gradient font-script text-4xl leading-tight">
                        {first.nickname} &amp; {second.nickname}
                    </p>
                    <div className="mt-6 h-0.5 w-40 overflow-hidden rounded-full bg-gold/20" aria-hidden="true">
                        <span className="bg-gold-gradient block h-full rounded-full" style={{ width: `${progress}%` }} />
                    </div>
                    <p className="mt-3 text-xs tracking-[0.3em] text-gold tabular-nums">{progress}%</p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
