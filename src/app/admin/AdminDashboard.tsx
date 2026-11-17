"use client";

import { Loader2, LogOut, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useConfirm } from "@/components/providers/ConfirmProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { Ornament } from "@/components/ui/Ornament";
import { getCoupleTitle } from "@/lib/couple";
import { ADMIN_IDLE_MINUTES } from "@/lib/limits";
import { weddingData } from "@/lib/weddingData";
import type { Guest, Wish } from "@/types";
import { AdminLogo } from "./AdminLogo";
import { useAdminApi, type AdminData, type ApiResult } from "./adminApi";
import { GuestPanel } from "./GuestPanel";
import { dangerButtonClass, ghostButtonClass, labelClass, mutedClass, panelClass } from "./ui";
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
    const [loggingOut, setLoggingOut] = useState(false);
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
        if (loading) return;
        setLoading(true);
        api
            .load()
            .then((result) => {
                if (applyResult(result)) toast.success("Data berhasil dimuat ulang");
            })
            .finally(() => setLoading(false));
    }

    async function handleLogout() {
        if (loggingOut) return;
        const confirmed = await confirm({
            title: "Keluar dari admin?",
            message: "Anda perlu memasukkan password lagi untuk masuk kembali.",
            confirmLabel: "Keluar",
        });
        if (!confirmed) return;
        setLoggingOut(true);
        const result = await api.logout();
        if (!result.ok) {
            setLoggingOut(false);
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
        { label: "Total tamu", value: guests.length, unit: "undangan", tone: "text-[#7a1a1a]" },
        { label: "Terkirim", value: sentCount, unit: "undangan", tone: "text-[#1f6b35]" },
        { label: "Belum dikirim", value: guests.length - sentCount, unit: "undangan", tone: "text-[#6b5a50]" },
        { label: "Hadir", value: attendingPeople, unit: "orang", tone: "text-[#1f6b35]" },
        { label: "Tidak hadir", value: notAttendingCount, unit: "tamu", tone: "text-[#a12a2a]" },
        { label: "Masih ragu", value: unsureCount, unit: "tamu", tone: "text-[#8a6410]" },
    ];

    const tabs: { id: Tab; label: string; count: number }[] = [
        { id: "tamu", label: "Daftar Tamu", count: guests.length },
        { id: "ucapan", label: "Ucapan", count: wishes.length },
    ];

    return (
        <div className="mx-auto max-w-4xl space-y-4">
            <header className={`${panelClass} flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between`}>
                <div className="flex items-center gap-4">
                    <AdminLogo />
                    <div>
                        <h1 className="text-lg font-semibold sm:text-xl">Admin Undangan</h1>
                        <p className={`text-sm ${mutedClass}`}>{getCoupleTitle(weddingData.couple)}</p>
                        <Ornament className="mt-1.5 w-28 text-[#c9a24b]" />
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={handleRefresh}
                        disabled={loading || loggingOut}
                        aria-busy={loading}
                        className={ghostButtonClass}
                    >
                        <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
                        {loading ? "Memuat..." : "Muat ulang"}
                    </button>
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        aria-busy={loggingOut}
                        className={dangerButtonClass}
                    >
                        {loggingOut ? (
                            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        ) : (
                            <LogOut className="size-4" aria-hidden="true" />
                        )}
                        {loggingOut ? "Keluar..." : "Keluar"}
                    </button>
                </div>
            </header>

            {loadFailed && (
                <p className="rounded-xl border border-[#f0c4c4] bg-[#fdecec] px-4 py-3 text-center text-sm text-[#a12a2a]">
                    {loadErrorMessage} Klik <span className="font-semibold">Muat ulang</span> untuk mencoba lagi.
                </p>
            )}

            <section aria-label="Statistik" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {stats.map((stat) => (
                    <div key={stat.label} className={`${panelClass} px-4 py-3.5`}>
                        <p className={labelClass}>{stat.label}</p>
                        <p className="mt-1 flex items-baseline gap-1.5">
                            <span className={`text-2xl font-semibold tabular-nums ${stat.tone}`}>{loading ? "–" : stat.value}</span>
                            <span className={`text-xs ${mutedClass}`}>{stat.unit}</span>
                        </p>
                    </div>
                ))}
            </section>

            <section className={panelClass}>
                <div role="tablist" aria-label="Kelola data" className="flex gap-6 border-b border-[#e7dccf] px-5">
                    {tabs.map((tab) => {
                        const selected = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActiveTab(tab.id)}
                                className={`-mb-px flex items-center gap-2 border-b-2 py-3.5 text-sm font-medium transition active:scale-[0.97] ${selected
                                    ? "border-[#7a1a1a] text-[#7a1a1a]"
                                    : "border-transparent text-[#6b5a55] hover:text-[#2b1a17]"
                                    }`}
                            >
                                {tab.label}
                                <span
                                    className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${selected ? "bg-[#7a1a1a] text-white" : "bg-[#efe7dd] text-[#6b5a50]"
                                        }`}
                                >
                                    {tab.count}
                                </span>
                            </button>
                        );
                    })}
                </div>
                <div className="p-4 sm:p-5">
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
