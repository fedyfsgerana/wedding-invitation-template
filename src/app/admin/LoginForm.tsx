"use client";

import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import { FiligreeCorners } from "@/components/ui/Filigree";
import { Ornament } from "@/components/ui/Ornament";
import { getCoupleTitle } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import { AdminLogo } from "./AdminLogo";
import { fieldClass, labelClass, mutedClass, panelClass, primaryButtonClass } from "./ui";

export function LoginForm() {
    const router = useRouter();
    const toast = useToast();
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (loading) return;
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
        <div className="flex min-h-[calc(100svh-7rem)] items-center justify-center">
            <form onSubmit={handleSubmit} className={`relative w-full max-w-sm p-8 sm:p-9 ${panelClass}`}>
                <FiligreeCorners className="size-12 text-[#c9a24b]" />
                <div className="relative text-center">
                    <AdminLogo size="lg" className="mx-auto" />
                    <h1 className="mt-5 text-xl font-semibold">Admin Undangan</h1>
                    <p className={`mt-1 text-sm ${mutedClass}`}>{getCoupleTitle(weddingData.couple)}</p>
                    <Ornament className="mx-auto mt-3 w-32 text-[#c9a24b]" />
                </div>

                <div className="relative mt-6">
                    <label htmlFor="admin-password" className={labelClass}>
                        Password
                    </label>
                    <div className="relative mt-1.5">
                        <input
                            id="admin-password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            required
                            autoFocus
                            disabled={loading}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Masukkan password"
                            className={`${fieldClass} pr-11 disabled:opacity-60`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((current) => !current)}
                            aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                            className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-[#6b5a55] transition hover:bg-[#f5efe8] hover:text-[#2b1a17] active:scale-95"
                        >
                            {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    aria-busy={loading}
                    className={`${primaryButtonClass} relative mt-6 w-full py-3`}
                >
                    {loading ? (
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    ) : (
                        <LogIn className="size-4" aria-hidden="true" />
                    )}
                    {loading ? "Memeriksa..." : "Masuk"}
                </button>
            </form>
        </div>
    );
}
