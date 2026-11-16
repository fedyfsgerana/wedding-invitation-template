"use client";

import { LogOut, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { weddingData } from "@/lib/weddingData";
import type { Guest, Wish } from "@/types";
import { GuestPanel } from "./GuestPanel";
import { cardClass, ghostButtonClass } from "./ui";
import { WishPanel } from "./WishPanel";

type Tab = "tamu" | "ucapan";

type AdminData = {
    guests: Guest[];
    wishes: Wish[];
};

const tabs: { id: Tab; label: string }[] = [
    { id: "tamu", label: "Daftar Tamu" },
    { id: "ucapan", label: "Ucapan" },
];

const loadErrorMessage = "Gagal memuat data. Periksa koneksi ke Google Sheets.";

async function fetchAdminData(): Promise<AdminData | "unauthorized"> {
    const [guestResponse, wishResponse] = await Promise.all([fetch("/api/admin/guests"), fetch("/api/admin/wishes")]);
    if (guestResponse.status === 401 || wishResponse.status === 401) return "unauthorized";
    if (!guestResponse.ok || !wishResponse.ok) throw new Error("Gagal memuat");
    const [guestData, wishData] = await Promise.all([guestResponse.json(), wishResponse.json()]);
    return { guests: guestData.guests, wishes: wishData.wishes };
}

export function AdminDashboard() {
    const router = useRouter();
    const [guests, setGuests] = useState<Guest[]>([]);
    const [wishes, setWishes] = useState<Wish[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeTab, setActiveTab] = useState<Tab>("tamu");

    const applyResult = useCallback(
        (result: AdminData | "unauthorized") => {
            if (result === "unauthorized") {
                router.refresh();
                return;
            }
            setGuests(result.guests);
            setWishes(result.wishes);
            setError("");
        },
        [router],
    );

    useEffect(() => {
        let active = true;
        fetchAdminData()
            .then((result) => {
                if (active) applyResult(result);
            })
            .catch(() => {
                if (active) setError(loadErrorMessage);
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [applyResult]);

    function handleRefresh() {
        setLoading(true);
        fetchAdminData()
            .then(applyResult)
            .catch(() => setError(loadErrorMessage))
            .finally(() => setLoading(false));
    }

    async function handleLogout() {
        await fetch("/api/admin/session", { method: "DELETE" });
        router.refresh();
    }

    const sentCount = guests.filter((guest) => guest.sent).length;
    const attendingPeople = wishes
        .filter((wish) => wish.attendance === "hadir")
        .reduce((total, wish) => total + wish.guestCount, 0);
    const notAttendingCount = wishes.filter((wish) => wish.attendance === "tidak_hadir").length;
    const unsureCount = wishes.filter((wish) => wish.attendance === "ragu").length;

    const stats = [
        { label: "Total tamu", value: guests.length },
        { label: "Link terkirim", value: sentCount },
        { label: "Belum dikirim", value: guests.length - sentCount },
        { label: "Hadir", value: `${attendingPeople} orang` },
        { label: "Tidak hadir", value: notAttendingCount },
        { label: "Masih ragu", value: unsureCount },
    ];

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <header className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="font-serif text-3xl font-semibold">Admin Undangan</h1>
                    <p className="text-sm text-muted">{weddingData.site.title}</p>
                </div>
                <div className="flex gap-2">
                    <button type="button" onClick={handleRefresh} disabled={loading} className={ghostButtonClass}>
                        <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
                        Muat ulang
                    </button>
                    <button type="button" onClick={handleLogout} className={ghostButtonClass}>
                        <LogOut className="size-3.5" aria-hidden="true" />
                        Keluar
                    </button>
                </div>
            </header>

            {error && (
                <p role="alert" className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
                    {error}
                </p>
            )}

            <section aria-label="Statistik" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                    <div key={stat.label} className={cardClass}>
                        <p className="text-xs text-muted">{stat.label}</p>
                        <p className="mt-1 font-serif text-2xl font-semibold tabular-nums">{loading ? "–" : stat.value}</p>
                    </div>
                ))}
            </section>

            <div role="tablist" aria-label="Kelola data" className="flex gap-2 rounded-full border border-border bg-surface p-1">
                {tabs.map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${selected ? "bg-accent text-accent-foreground" : "text-muted hover:text-accent"
                                }`}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {activeTab === "tamu" ? (
                <GuestPanel guests={guests} setGuests={setGuests} />
            ) : (
                <WishPanel wishes={wishes} setWishes={setWishes} />
            )}
        </div>
    );
}
