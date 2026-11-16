"use client";

import { Eye, EyeOff, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import { Ornament } from "@/components/ui/Ornament";
import { getCoupleTitle } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import { fieldClass, labelClass, primaryButtonClass } from "./ui";

export function LoginForm() {
    const router = useRouter();
    const toast = useToast();
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        try {
            const response = await fetch("/api/admin/session", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password }),
            });
            const data = await response.json();
            if (!response.ok) {
                toast.error(data.error ?? "Gagal masuk");
                return;
            }
            toast.success("Berhasil masuk. Selamat datang!");
            router.refresh();
        } catch {
            toast.error("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-[calc(100svh-5rem)] items-center justify-center">
            <form onSubmit={handleSubmit} className="relative w-full max-w-sm rounded-3xl bg-surface p-8 shadow-sm sm:p-10">
                <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-ornament/40" aria-hidden="true" />
                <div className="relative space-y-7">
                    <div className="text-center">
                        <p className="font-script text-4xl text-highlight">Selamat datang</p>
                        <h1 className="mt-1 font-serif text-2xl font-medium tracking-[0.12em] uppercase">Admin Undangan</h1>
                        <Ornament className="mx-auto mt-3 w-32 text-ornament" />
                        <p className="mt-3 text-sm text-muted">{getCoupleTitle(weddingData.couple)}</p>
                    </div>

                    <div>
                        <label htmlFor="admin-password" className={labelClass}>
                            Password
                        </label>
                        <div className="relative mt-2">
                            <input
                                id="admin-password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                required
                                autoFocus
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                placeholder="Masukkan password"
                                className={`${fieldClass} pr-11`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((current) => !current)}
                                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                                className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:text-foreground"
                            >
                                {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className={`${primaryButtonClass} w-full py-3`}>
                        <LogIn className="size-4" aria-hidden="true" />
                        {loading ? "Memeriksa..." : "Masuk"}
                    </button>
                </div>
            </form>
        </div>
    );
}
