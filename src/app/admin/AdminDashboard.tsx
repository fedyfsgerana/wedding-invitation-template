"use client";

import { LogOut, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useConfirm } from "@/components/providers/ConfirmProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { getCoupleTitle } from "@/lib/couple";
import { ADMIN_IDLE_MINUTES } from "@/lib/limits";
import { weddingData } from "@/lib/weddingData";
import type { Guest, Wish } from "@/types";
import { useAdminApi, type AdminData, type ApiResult } from "./adminApi";
import { GuestPanel } from "./GuestPanel";
import { ghostButtonClass, labelClass, panelClass } from "./ui";
import { WishPanel } from "./WishPanel";

type Tab = "tamu" | "ucapan";

const loadErrorMessage = "Gagal memuat data. Periksa koneksi ke Google Sheets.";
const idleLimitMs = ADMIN_IDLE_MINUTES * 60 * 1000;
const activityEvents = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

export function AdminDashboard() {
    const router = useRouter();
    const toast = useToast();
    const confirm = useConfirm();
    const api = useAdminApi();
    const [guests, setGuests] = useState<Guest[]>([]);
    const [wishes, setWishes] = useState<Wish[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadFailed, setLoadFailed] = useState(false);
    const [activeTab, setActiveTab] = useState<Tab>("tamu");

    const applyResult = useCallback(
        (result: ApiResult<AdminData>) => {
            if (result.ok) {
                setGuests(result.data.guests);
                setWishes(result.data.wishes);
                setLoadFailed(false);
                return true;
            }
            if (result.status === 401) {
                toast.info("Sesi berakhir. Silakan masuk kembali.");
                router.refresh();
                return false;
            }
            setLoadFailed(true);
            toast.error(loadErrorMessage);
            return false;
        },
        [router, toast],
    );

    useEffect(() => {
        let active = true;
        api
            .load()
            .then((result) => {
                if (active) applyResult(result);
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [api, applyResult]);

    useEffect(() => {
        let lastActivity = Date.now();
        let timer: ReturnType<typeof setTimeout> | undefined;
        let expired = false;

        const expire = async () => {
            if (expired) return;
            expired = true;
            await api.logout();
            toast.info(`Anda otomatis keluar karena tidak ada aktivitas selama ${ADMIN_IDLE_MINUTES} menit`);
            router.refresh();
        };

        const schedule = () => {
            clearTimeout(timer);
            timer = setTimeout(expire, Math.max(0, idleLimitMs - (Date.now() - lastActivity)));
        };

        const handleActivity = () => {
            lastActivity = Date.now();
            schedule();
        };

        const handleVisibility = () => {
            if (document.visibilityState !== "visible") return;
            if (Date.now() - lastActivity >= idleLimitMs) {
                void expire();
                return;
            }
            schedule();
        };

        activityEvents.forEach((name) => window.addEventListener(name, handleActivity, { passive: true }));
        document.addEventListener("visibilitychange", handleVisibility);
        schedule();

        return () => {
            clearTimeout(timer);
            activityEvents.forEach((name) => window.removeEventListener(name, handleActivity));
            document.removeEventListener("visibilitychange", handleVisibility);
        };
    }, [api, router, toast]);

    function handleRefresh() {
        setLoading(true);
        api
            .load()
            .then((result) => {
                if (applyResult(result)) toast.success("Data berhasil dimuat ulang");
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
        const result = await api.logout();
        if (!result.ok) {
            toast.error(result.error);
            return;
        }
        toast.success("Berhasil keluar");
        router.refresh();
    }

    const sentCount = guests.filter((guest) => guest.sent).length;
    const attendingPeople = wishes
        .filter((wish) => wish.attendance === "hadir")
        .reduce((total, wish) => total + wish.guestCount, 0);
    const notAttendingCount = wishes.filter((wish) => wish.attendance === "tidak_hadir").length;
    const unsureCount = wishes.filter((wish) => wish.attendance === "ragu").length;

    const stats = [
        { label: "Total tamu", value: guests.length, unit: "undangan" },
        { label: "Terkirim", value: sentCount, unit: "undangan" },
        { label: "Belum dikirim", value: guests.length - sentCount, unit: "undangan" },
        { label: "Hadir", value: attendingPeople, unit: "orang" },
        { label: "Tidak hadir", value: notAttendingCount, unit: "tamu" },
        { label: "Masih ragu", value: unsureCount, unit: "tamu" },
    ];

    const tabs: { id: Tab; label: string; count: number }[] = [
        { id: "tamu", label: "Daftar Tamu", count: guests.length },
        { id: "ucapan", label: "Ucapan", count: wishes.length },
    ];

    return (
        <div className="mx-auto max-w-4xl space-y-5">
            <header className={`${panelClass} flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between`}>
                <div>
                    <p className="font-script text-3xl leading-none text-highlight">Dashboard</p>
                    <h1 className="mt-1 font-serif text-2xl font-medium tracking-[0.12em] uppercase">Admin Undangan</h1>
                    <p className="mt-1 text-sm text-muted">{getCoupleTitle(weddingData.couple)}</p>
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

            {loadFailed && (
                <p className="rounded-2xl bg-surface px-4 py-3 text-center text-sm text-muted shadow-sm">
                    {loadErrorMessage} Klik <span className="font-medium text-foreground">Muat ulang</span> untuk mencoba lagi.
                </p>
            )}

            <section
                aria-label="Statistik"
                className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border/70 shadow-sm sm:grid-cols-3 lg:grid-cols-6"
            >
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-surface px-5 py-4">
                        <p className={labelClass}>{stat.label}</p>
                        <p className="mt-2 flex items-baseline gap-1.5">
                            <span className="font-serif text-3xl leading-none font-medium text-highlight lining-nums tabular-nums">
                                {loading ? "–" : stat.value}
                            </span>
                            <span className="text-[11px] text-muted">{stat.unit}</span>
                        </p>
                    </div>
                ))}
            </section>

            <section className={panelClass}>
                <div role="tablist" aria-label="Kelola data" className="flex gap-6 border-b border-border/70 px-6">
                    {tabs.map((tab) => {
                        const selected = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActiveTab(tab.id)}
                                className={`-mb-px flex items-center gap-2 border-b-2 py-4 text-[11px] font-medium tracking-[0.15em] uppercase transition ${selected ? "border-accent text-foreground" : "border-transparent text-muted hover:text-highlight"
                                    }`}
                            >
                                {tab.label}
                                <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] tabular-nums ${selected ? "bg-accent text-accent-foreground" : "bg-sand text-muted"
                                        }`}
                                >
                                    {tab.count}
                                </span>
                            </button>
                        );
                    })}
                </div>
                <div className="p-5 sm:p-6">
                    {activeTab === "tamu" ? (
                        <GuestPanel guests={guests} setGuests={setGuests} />
                    ) : (
                        <WishPanel wishes={wishes} setWishes={setWishes} />
                    )}
                </div>
            </section>
        </div>
    );
}
