"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Ornament } from "@/components/ui/Ornament";

type ConfirmOptions = {
    title: string;
    message?: string;
    confirmLabel?: string;
    cancelLabel?: string;
};

type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFn | null>(null);

export function ConfirmProvider({ children }: { children: ReactNode }) {
    const [options, setOptions] = useState<ConfirmOptions | null>(null);
    const resolverRef = useRef<((value: boolean) => void) | null>(null);

    const confirm = useCallback<ConfirmFn>((nextOptions) => {
        return new Promise<boolean>((resolve) => {
            resolverRef.current = resolve;
            setOptions(nextOptions);
        });
    }, []);

    const close = useCallback((result: boolean) => {
        resolverRef.current?.(result);
        resolverRef.current = null;
        setOptions(null);
    }, []);

    useEffect(() => {
        if (!options) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") close(false);
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [options, close]);

    return (
        <ConfirmContext value={confirm}>
            {children}
            <AnimatePresence>
                {options && (
                    <motion.div
                        className="fixed inset-0 z-80 flex items-center justify-center bg-[#2f2d2a]/50 p-4 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => close(false)}
                    >
                        <motion.div
                            role="alertdialog"
                            aria-modal="true"
                            aria-labelledby="confirm-title"
                            aria-describedby={options.message ? "confirm-message" : undefined}
                            initial={{ opacity: 0, scale: 0.95, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 8 }}
                            transition={{ duration: 0.2 }}
                            onClick={(event) => event.stopPropagation()}
                            className="relative w-full max-w-sm rounded-3xl bg-surface p-7 text-center shadow-xl"
                        >
                            <div
                                className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-ornament/40"
                                aria-hidden="true"
                            />
                            <div className="relative">
                                <h2 id="confirm-title" className="font-serif text-2xl font-medium">
                                    {options.title}
                                </h2>
                                <Ornament className="mx-auto mt-2 w-28 text-ornament" />
                                {options.message && (
                                    <p id="confirm-message" className="mt-3 text-sm leading-relaxed text-muted">
                                        {options.message}
                                    </p>
                                )}
                                <div className="mt-6 flex gap-2">
                                    <button
                                        type="button"
                                        autoFocus
                                        onClick={() => close(false)}
                                        className="flex-1 rounded-full border border-border bg-surface px-4 py-2.5 text-[11px] font-medium tracking-[0.15em] uppercase transition hover:border-highlight hover:text-highlight"
                                    >
                                        {options.cancelLabel ?? "Batal"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => close(true)}
                                        className="flex-1 rounded-full bg-accent px-4 py-2.5 text-[11px] font-medium tracking-[0.15em] text-accent-foreground uppercase shadow-sm transition hover:opacity-90"
                                    >
                                        {options.confirmLabel ?? "Ya, lanjutkan"}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </ConfirmContext>
    );
}

export function useConfirm() {
    const context = useContext(ConfirmContext);
    if (!context) throw new Error("useConfirm harus dipakai di dalam ConfirmProvider");
    return context;
}
