"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

export function LoadingScreen() {
    const { site, couple } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const reduceMotion = useReducedMotion();
    const [visible, setVisible] = useState(true);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    role="status"
                    aria-live="polite"
                    aria-label="Memuat undangan"
                    className="fixed inset-0 z-80 flex flex-col items-center justify-center bg-background px-6 text-center"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <p className="text-gold-gradient font-script text-6xl leading-none">{site.initials}</p>
                    <p className="mt-4 text-xs tracking-[0.45em] text-gold uppercase">The Wedding of</p>
                    <p className="text-gold-gradient mt-1 font-script text-4xl leading-tight">
                        {first.nickname} &amp; {second.nickname}
                    </p>

                    <div className="mt-8 h-0.5 w-48 overflow-hidden rounded-full bg-gold/20" aria-hidden="true">
                        <motion.span
                            className="bg-gold-gradient block h-full w-full origin-left rounded-full"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: reduceMotion ? 0.3 : 1.4, ease: "easeInOut" }}
                            onAnimationComplete={() => setVisible(false)}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
