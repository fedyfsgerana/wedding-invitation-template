"use client";

import { Check, Copy, Plus, Search, Send, Trash2, Undo2 } from "lucide-react";
import { useMemo, useState, type Dispatch, type SetStateAction, type SubmitEvent } from "react";
import { useConfirm } from "@/components/providers/ConfirmProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { copyText } from "@/lib/clipboard";
import { guestLink } from "@/lib/format";
import { MAX_GUEST_NAME_LENGTH, MAX_GUEST_QUOTA } from "@/lib/limits";
import type { Guest } from "@/types";
import {
    badgeClasses,
    cardClass,
    dangerButtonClass,
    fieldClass,
    ghostButtonClass,
    labelClass,
    primaryButtonClass,
} from "./ui";

type Filter = "semua" | "terkirim" | "belum";

type GuestPanelProps = {
    guests: Guest[];
    setGuests: Dispatch<SetStateAction<Guest[]>>;
};

export function GuestPanel({ guests, setGuests }: GuestPanelProps) {
    const toast = useToast();
    const confirm = useConfirm();
    const [name, setName] = useState("");
    const [quota, setQuota] = useState(1);
    const [adding, setAdding] = useState(false);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState<Filter>("semua");
    const [busyId, setBusyId] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const visibleGuests = useMemo(() => {
        const keyword = query.trim().toLowerCase();
        return guests.filter((guest) => {
            const matchesFilter = filter === "semua" || (filter === "terkirim" ? guest.sent : !guest.sent);
            return matchesFilter && (!keyword || guest.name.toLowerCase().includes(keyword));
        });
    }, [guests, query, filter]);

    async function handleAdd(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setAdding(true);
        try {
            const response = await fetch("/api/admin/guests", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, quota }),
            });
            const data = await response.json();
            if (!response.ok) {
                toast.error(data.error ?? "Gagal menambah tamu");
                return;
            }
            setGuests((current) => [...current, data.guest]);
            setName("");
            setQuota(1);
            toast.success(`${data.guest.name} berhasil ditambahkan`);
        } catch {
            toast.error("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setAdding(false);
        }
    }

    async function handleCopy(guest: Guest) {
        const copied = await copyText(guestLink(guest.slug));
        if (!copied) {
            toast.error("Gagal menyalin link. Coba lagi.");
            return;
        }
        setCopiedId(guest.id);
        toast.success(`Link untuk ${guest.name} disalin`);
        setTimeout(() => setCopiedId((current) => (current === guest.id ? null : current)), 2000);
    }

    async function handleToggleSent(guest: Guest) {
        setBusyId(guest.id);
        try {
            const response = await fetch(`/api/admin/guests/${guest.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ sent: !guest.sent }),
            });
            if (!response.ok) {
                toast.error("Gagal memperbarui status kirim");
                return;
            }
            setGuests((current) => current.map((item) => (item.id === guest.id ? { ...item, sent: !guest.sent } : item)));
            toast.success(guest.sent ? `${guest.name} ditandai belum dikirim` : `${guest.name} ditandai terkirim`);
        } catch {
            toast.error("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setBusyId(null);
        }
    }

    async function handleDelete(guest: Guest) {
        const confirmed = await confirm({
            title: "Hapus tamu?",
            message: `${guest.name} akan dihapus dari daftar tamu dan link undangannya tidak bisa dipakai untuk RSVP lagi.`,
            confirmLabel: "Hapus",
        });
        if (!confirmed) return;
        setBusyId(guest.id);
        try {
            const response = await fetch(`/api/admin/guests/${guest.id}`, { method: "DELETE" });
            if (!response.ok) {
                toast.error("Gagal menghapus tamu");
                return;
            }
            setGuests((current) => current.filter((item) => item.id !== guest.id));
            toast.success(`${guest.name} berhasil dihapus`);
        } catch {
            toast.error("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setBusyId(null);
        }
    }

    return (
        <div className="space-y-5">
            <form onSubmit={handleAdd} className={cardClass}>
                <p className="font-serif text-xl font-medium">Tambah tamu</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_6rem_auto] sm:items-end">
                    <div>
                        <label htmlFor="guest-name" className={labelClass}>
                            Nama tamu
                        </label>
                        <input
                            id="guest-name"
                            required
                            maxLength={MAX_GUEST_NAME_LENGTH}
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Contoh: Budi Santoso"
                            className={`mt-2 ${fieldClass}`}
                        />
                    </div>
                    <div>
                        <label htmlFor="guest-quota" className={labelClass}>
                            Kuota
                        </label>
                        <input
                            id="guest-quota"
                            type="number"
                            min={1}
                            max={MAX_GUEST_QUOTA}
                            required
                            value={quota}
                            onChange={(event) => setQuota(Number(event.target.value))}
                            className={`mt-2 ${fieldClass}`}
                        />
                    </div>
                    <button type="submit" disabled={adding} className={primaryButtonClass}>
                        <Plus className="size-4" aria-hidden="true" />
                        {adding ? "Menyimpan..." : "Tambah"}
                    </button>
                </div>
            </form>

            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        aria-label="Cari nama tamu"
                        placeholder="Cari nama tamu"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        className={`${fieldClass} bg-surface pl-10`}
                    />
                </div>
                <select
                    aria-label="Filter status kirim"
                    value={filter}
                    onChange={(event) => setFilter(event.target.value as Filter)}
                    className={`${fieldClass} bg-surface sm:w-48`}
                >
                    <option value="semua">Semua status</option>
                    <option value="belum">Belum dikirim</option>
                    <option value="terkirim">Sudah dikirim</option>
                </select>
            </div>

            <p className="text-xs text-muted">
                Menampilkan {visibleGuests.length} dari {guests.length} tamu
            </p>

            <ul className="space-y-3">
                {visibleGuests.length === 0 ? (
                    <li className={`${cardClass} text-center text-sm text-muted`}>Belum ada tamu.</li>
                ) : (
                    visibleGuests.map((guest) => {
                        const busy = busyId === guest.id;
                        const copied = copiedId === guest.id;
                        return (
                            <li key={guest.id} className={cardClass}>
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <span
                                            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand font-serif text-lg font-medium text-highlight"
                                            aria-hidden="true"
                                        >
                                            {guest.name.charAt(0).toUpperCase()}
                                        </span>
                                        <div>
                                            <p className="font-medium">{guest.name}</p>
                                            <p className="mt-0.5 text-xs text-muted">
                                                {guest.quota} orang · /?to={guest.slug}
                                            </p>
                                        </div>
                                    </div>
                                    <span
                                        className={`rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.08em] uppercase ${guest.sent ? badgeClasses.strong : badgeClasses.soft
                                            }`}
                                    >
                                        {guest.sent ? "Terkirim" : "Belum dikirim"}
                                    </span>
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                                    <button type="button" onClick={() => handleCopy(guest)} className={ghostButtonClass}>
                                        {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                                        {copied ? "Tersalin" : "Salin link"}
                                    </button>
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => handleToggleSent(guest)}
                                        className={ghostButtonClass}
                                    >
                                        {guest.sent ? (
                                            <Undo2 className="size-3.5" aria-hidden="true" />
                                        ) : (
                                            <Send className="size-3.5" aria-hidden="true" />
                                        )}
                                        {guest.sent ? "Tandai belum" : "Tandai terkirim"}
                                    </button>
                                    <button type="button" disabled={busy} onClick={() => handleDelete(guest)} className={dangerButtonClass}>
                                        <Trash2 className="size-3.5" aria-hidden="true" />
                                        Hapus
                                    </button>
                                </div>
                            </li>
                        );
                    })
                )}
            </ul>
        </div>
    );
}
