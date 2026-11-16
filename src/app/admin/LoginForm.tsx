"use client";

import { LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { Ornament } from "@/components/ui/Ornament";
import { weddingData } from "@/lib/weddingData";
import { fieldClass, labelClass, primaryButtonClass } from "./ui";

export function LoginForm() {
    const router = useRouter();
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError("");
        try {
            const response = await fetch("/api/admin/session", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password }),
            });
            const data = await response.json();
            if (!response.ok) {
                setError(data.error ?? "Gagal masuk");
                return;
            }
            router.refresh();
        } catch {
            setError("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="relative mx-auto mt-10 max-w-sm rounded-3xl bg-surface p-8 shadow-sm sm:mt-16">
            <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-ornament/40" aria-hidden="true" />
            <div className="relative space-y-6">
                <div className="text-center">
                    <p className="font-script text-4xl text-highlight">Selamat datang</p>
                    <h1 className="mt-1 font-serif text-2xl font-medium tracking-[0.12em] uppercase">Admin Undangan</h1>
                    <Ornament className="mx-auto mt-3 w-32 text-ornament" />
                    <p className="mt-3 text-xs text-muted">{weddingData.site.title}</p>
                </div>
                <div>
                    <label htmlFor="admin-password" className={labelClass}>
                        Password
                    </label>
                    <input
                        id="admin-password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className={`mt-2 ${fieldClass}`}
                    />
                </div>
                {error && (
                    <p role="alert" className="rounded-xl bg-sand px-4 py-3 text-sm">
                        {error}
                    </p>
                )}
                <button type="submit" disabled={loading} className={`${primaryButtonClass} w-full py-3`}>
                    <LogIn className="size-4" aria-hidden="true" />
                    {loading ? "Memeriksa..." : "Masuk"}
                </button>
            </div>
        </form>
    );
}
