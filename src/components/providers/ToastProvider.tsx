"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

type ToastTone = "success" | "error" | "info";

type ToastItem = {
    id: number;
    tone: ToastTone;
    message: string;
};

type ToastApi = {
    success: (message: string) => void;
    error: (message: string) => void;
    info: (message: string) => void;
};

const toastDuration = 3500;
const maxVisibleToasts = 3;

const toneStyles: Record<ToastTone, { bar: string; icon: typeof CircleCheck; iconClass: string }> = {
    success: { bar: "bg-highlight", icon: CircleCheck, iconClass: "text-highlight" },
    error: { bar: "bg-foreground/70", icon: CircleAlert, iconClass: "text-foreground" },
    info: { bar: "bg-ornament", icon: Info, iconClass: "text-muted" },
};

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const nextId = useRef(0);

    const dismiss = useCallback((id: number) => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
    }, []);

    const push = useCallback(
        (tone: ToastTone, message: string) => {
            nextId.current += 1;
            const id = nextId.current;
            setToasts((current) => [...current.slice(-(maxVisibleToasts - 1)), { id, tone, message }]);
            setTimeout(() => dismiss(id), toastDuration);
        },
        [dismiss],
    );

    const api = useMemo<ToastApi>(
        () => ({
            success: (message) => push("success", message),
            error: (message) => push("error", message),
            info: (message) => push("info", message),
        }),
        [push],
    );

    return (
        <ToastContext value={api}>
            {children}
            <div
                aria-live="polite"
                className="pointer-events-none fixed inset-x-0 top-4 z-90 flex flex-col items-center gap-2 px-4"
            >
                <AnimatePresence initial={false}>
                    {toasts.map((toast) => {
                        const { bar, icon: Icon, iconClass } = toneStyles[toast.tone];
                        return (
                            <motion.div
                                key={toast.id}
                                layout
                                role={toast.tone === "error" ? "alert" : "status"}
                                initial={{ opacity: 0, y: -12, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                                transition={{ duration: 0.25 }}
                                className="pointer-events-auto flex w-full max-w-sm items-center gap-3 overflow-hidden rounded-2xl border border-border bg-surface py-3 pr-3 pl-0 shadow-lg shadow-black/10"
                            >
                                <span className={`h-8 w-1 shrink-0 rounded-r-full ${bar}`} aria-hidden="true" />
                                <Icon className={`size-5 shrink-0 ${iconClass}`} aria-hidden="true" />
                                <p className="flex-1 text-sm leading-snug">{toast.message}</p>
                                <button
                                    type="button"
                                    onClick={() => dismiss(toast.id)}
                                    aria-label="Tutup notifikasi"
                                    className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-sand hover:text-foreground"
                                >
                                    <X className="size-4" aria-hidden="true" />
                                </button>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </ToastContext>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToast harus dipakai di dalam ToastProvider");
    return context;
}
