"use client";

import { Eye, LogOut, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useConfirm } from "@/components/providers/ConfirmProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { Ornament } from "@/components/ui/Ornament";
import { getCoupleTitle } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import type { Guest, Wish } from "@/types";
import { useAdminApi, type AdminData, type ApiResult } from "./adminApi";
import { GuestPanel } from "./GuestPanel";
import { cardClass, ghostButtonClass, labelClass } from "./ui";
import { WishPanel } from "./WishPanel";

type Tab = "tamu" | "ucapan";

const tabs: { id: Tab; label: string }[] = [
    { id: "tamu", label: "Daftar Tamu" },
    { id: "ucapan", label: "Ucapan" },
];

const loadErrorMessage = "Gagal memuat data. Periksa koneksi ke Google Sheets.";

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
        if (api.preview) {
            toast.info("Mode pratinjau tidak memakai login");
            return;
        }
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
        { label: "Link terkirim", value: sentCount, unit: "undangan" },
        { label: "Belum dikirim", value: guests.length - sentCount, unit: "undangan" },
        { label: "Hadir", value: attendingPeople, unit: "orang" },
        { label: "Tidak hadir", value: notAttendingCount, unit: "tamu" },
        { label: "Masih ragu", value: unsureCount, unit: "tamu" },
    ];

    return (
        <div className="mx-auto max-w-3xl space-y-8">
            {api.preview && (
                <div className="flex items-center justify-center gap-2 rounded-full border border-highlight/40 bg-surface px-4 py-2 text-xs text-highlight shadow-sm">
                    <Eye className="size-4" aria-hidden="true" />
                    Mode pratinjau · data contoh, perubahan tidak disimpan
                </div>
            )}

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
