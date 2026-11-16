"use client";

import { LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { cardClass, fieldClass, primaryButtonClass } from "./ui";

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
        <form onSubmit={handleSubmit} className={`${cardClass} mx-auto mt-16 max-w-sm space-y-5 p-8`}>
            <div className="text-center">
                <LockKeyhole className="mx-auto size-8 text-accent" aria-hidden="true" />
                <h1 className="mt-3 font-serif text-2xl font-semibold">Admin Undangan</h1>
                <p className="mt-1 text-sm text-muted">Masukkan password untuk melanjutkan</p>
            </div>
            <div>
                <label htmlFor="admin-password" className="text-sm font-medium">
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
                <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
                    {error}
                </p>
            )}
            <button type="submit" disabled={loading} className={`${primaryButtonClass} w-full`}>
                {loading ? "Memeriksa..." : "Masuk"}
            </button>
        </form>
    );
}
