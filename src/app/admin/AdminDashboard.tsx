"use client";

import { LogOut, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useConfirm } from "@/components/providers/ConfirmProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { Ornament } from "@/components/ui/Ornament";
import { getCoupleTitle } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import type { Guest, Wish } from "@/types";
import { GuestPanel } from "./GuestPanel";
import { cardClass, ghostButtonClass, labelClass } from "./ui";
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
    const toast = useToast();
    const confirm = useConfirm();
    const [guests, setGuests] = useState<Guest[]>([]);
    const [wishes, setWishes] = useState<Wish[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadFailed, setLoadFailed] = useState(false);
    const [activeTab, setActiveTab] = useState<Tab>("tamu");

    const applyResult = useCallback(
        (result: AdminData | "unauthorized") => {
            if (result === "unauthorized") {
                toast.info("Sesi berakhir. Silakan masuk kembali.");
                router.refresh();
                return false;
            }
            setGuests(result.guests);
            setWishes(result.wishes);
            setLoadFailed(false);
            return true;
        },
        [router, toast],
    );

    useEffect(() => {
        let active = true;
        fetchAdminData()
            .then((result) => {
                if (active) applyResult(result);
            })
            .catch(() => {
                if (!active) return;
                setLoadFailed(true);
                toast.error(loadErrorMessage);
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [applyResult, toast]);

    function handleRefresh() {
        setLoading(true);
        fetchAdminData()
            .then((result) => {
                if (applyResult(result)) toast.success("Data berhasil dimuat ulang");
            })
            .catch(() => {
                setLoadFailed(true);
                toast.error(loadErrorMessage);
            })
            .finally(() => setLoading(false));
    }

    async function handleLogout() {
        const confirmed = await confirm({
            title: "Keluar dari admin?",
            message: "Anda perlu memasukkan password lagi untuk masuk kembali.",
            confirmLabel: "Keluar",
        });
        if (!confirmed) return;
        try {
            await fetch("/api/admin/session", { method: "DELETE" });
            toast.success("Berhasil keluar");
            router.refresh();
        } catch {
            toast.error("Gagal keluar. Silakan coba lagi.");
        }
    }

    const sentCount = guests.filter((guest) => guest.sent).length;
    const attendingPeople = wishes
        .filter((wish) => wish.attendance === "hadir")
        .reduce((total, wish) => total + wish.guestCount, 0);
    const notAttendingCount = wishes.filter((wish) => wish.attendance === "tidak_hadir").length;
    const unsureCount = wishes.filter((wish) => wish.attendance === "ragu").length;

    const stats = [
        { label: "Total tamu", value: guests.length, unit: "undangan" },
        { label: "Link terkirim", value: sentCount, unit: "undangan" },
        { label: "Belum dikirim", value: guests.length - sentCount, unit: "undangan" },
        { label: "Hadir", value: attendingPeople, unit: "orang" },
        { label: "Tidak hadir", value: notAttendingCount, unit: "tamu" },
        { label: "Masih ragu", value: unsureCount, unit: "tamu" },
    ];

    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <header className="text-center">
                <p className="font-script text-4xl text-highlight">Dashboard</p>
                <h1 className="mt-1 font-serif text-3xl font-medium tracking-[0.12em] uppercase">Admin Undangan</h1>
                <Ornament className="mx-auto mt-3 w-36 text-ornament" />
                <p className="mt-3 text-sm text-muted">{getCoupleTitle(weddingData.couple)}</p>
                <div className="mt-5 flex justify-center gap-2">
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

            {loadFailed && (
                <p className="rounded-xl bg-surface px-4 py-3 text-center text-sm text-muted shadow-sm">
                    {loadErrorMessage} Klik <span className="font-medium text-foreground">Muat ulang</span> untuk mencoba lagi.
                </p>
            )}

            <section aria-label="Statistik" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                    <div key={stat.label} className={cardClass}>
                        <p className={labelClass}>{stat.label}</p>
                        <p className="mt-2 flex items-baseline gap-1.5">
                            <span className="font-serif text-4xl leading-none font-medium text-highlight lining-nums tabular-nums">
                                {loading ? "–" : stat.value}
                            </span>
                            <span className="text-xs text-muted">{stat.unit}</span>
                        </p>
                    </div>
                ))}
            </section>

            <div role="tablist" aria-label="Kelola data" className="flex gap-1 rounded-full bg-surface p-1 shadow-sm">
                {tabs.map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 rounded-full px-4 py-2.5 text-[11px] font-medium tracking-[0.15em] uppercase transition ${selected ? "bg-accent text-accent-foreground" : "text-muted hover:text-highlight"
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
