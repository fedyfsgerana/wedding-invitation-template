"use client";

import { Check, Copy, Plus, Search, Send, Trash2, Undo2 } from "lucide-react";
import { useMemo, useState, type Dispatch, type FormEvent, type SetStateAction } from "react";
import { guestLink } from "@/lib/format";
import type { Guest } from "@/types";
import { badgeClasses, cardClass, fieldClass, ghostButtonClass, primaryButtonClass } from "./ui";

type Filter = "semua" | "terkirim" | "belum";

type GuestPanelProps = {
    guests: Guest[];
    setGuests: Dispatch<SetStateAction<Guest[]>>;
};

async function copyText(text: string) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(textarea);
        return copied;
    }
}

export function GuestPanel({ guests, setGuests }: GuestPanelProps) {
    const [name, setName] = useState("");
    const [quota, setQuota] = useState(1);
    const [adding, setAdding] = useState(false);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState<Filter>("semua");
    const [busyId, setBusyId] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [feedback, setFeedback] = useState("");

    const visibleGuests = useMemo(() => {
        const keyword = query.trim().toLowerCase();
        return guests.filter((guest) => {
            const matchesFilter = filter === "semua" || (filter === "terkirim" ? guest.sent : !guest.sent);
            return matchesFilter && (!keyword || guest.name.toLowerCase().includes(keyword));
        });
    }, [guests, query, filter]);

    async function handleAdd(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setAdding(true);
        setFeedback("");
        try {
            const response = await fetch("/api/admin/guests", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, quota }),
            });
            const data = await response.json();
            if (!response.ok) {
                setFeedback(data.error ?? "Gagal menambah tamu");
                return;
            }
            setGuests((current) => [...current, data.guest]);
            setName("");
            setQuota(1);
            setFeedback(`${data.guest.name} berhasil ditambahkan`);
        } catch {
            setFeedback("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setAdding(false);
        }
    }

    async function handleCopy(guest: Guest) {
        const copied = await copyText(guestLink(guest.slug));
        if (!copied) return;
        setCopiedId(guest.id);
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
                setFeedback("Gagal memperbarui status kirim");
                return;
            }
            setGuests((current) => current.map((item) => (item.id === guest.id ? { ...item, sent: !guest.sent } : item)));
        } catch {
            setFeedback("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setBusyId(null);
        }
    }

    async function handleDelete(guest: Guest) {
        if (!window.confirm(`Hapus ${guest.name} dari daftar tamu?`)) return;
        setBusyId(guest.id);
        try {
            const response = await fetch(`/api/admin/guests/${guest.id}`, { method: "DELETE" });
            if (!response.ok) {
                setFeedback("Gagal menghapus tamu");
                return;
            }
            setGuests((current) => current.filter((item) => item.id !== guest.id));
            setFeedback(`${guest.name} dihapus`);
        } catch {
            setFeedback("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setBusyId(null);
        }
    }

    return (
        <div className="space-y-5">
            <form onSubmit={handleAdd} className={`${cardClass} grid gap-3 sm:grid-cols-[1fr_6rem_auto] sm:items-end`}>
                <div>
                    <label htmlFor="guest-name" className="text-xs font-medium text-muted">
                        Nama tamu
                    </label>
                    <input
                        id="guest-name"
                        required
                        maxLength={100}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Contoh: Budi Santoso"
                        className={`mt-1 ${fieldClass}`}
                    />
                </div>
                <div>
                    <label htmlFor="guest-quota" className="text-xs font-medium text-muted">
                        Kuota
                    </label>
                    <input
                        id="guest-quota"
                        type="number"
                        min={1}
                        max={20}
                        required
                        value={quota}
                        onChange={(event) => setQuota(Number(event.target.value))}
                        className={`mt-1 ${fieldClass}`}
                    />
                </div>
                <button type="submit" disabled={adding} className={primaryButtonClass}>
                    <Plus className="size-4" aria-hidden="true" />
                    {adding ? "Menyimpan..." : "Tambah"}
                </button>
            </form>

            {feedback && (
                <p className="text-sm text-muted" role="status">
                    {feedback}
                </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        aria-label="Cari nama tamu"
                        placeholder="Cari nama tamu"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        className={`${fieldClass} pl-9`}
                    />
                </div>
                <select
                    aria-label="Filter status kirim"
                    value={filter}
                    onChange={(event) => setFilter(event.target.value as Filter)}
                    className={`${fieldClass} sm:w-44`}
                >
                    <option value="semua">Semua</option>
                    <option value="belum">Belum dikirim</option>
                    <option value="terkirim">Sudah dikirim</option>
                </select>
            </div>

            <p className="text-xs text-muted">
                {visibleGuests.length} dari {guests.length} tamu
            </p>

            <ul className="space-y-3">
                {visibleGuests.length === 0 ? (
                    <li className={`${cardClass} text-center text-sm text-muted`}>Tidak ada tamu.</li>
                ) : (
                    visibleGuests.map((guest) => {
                        const busy = busyId === guest.id;
                        const copied = copiedId === guest.id;
                        return (
                            <li key={guest.id} className={cardClass}>
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                        <p className="font-semibold">{guest.name}</p>
                                        <p className="mt-0.5 text-xs text-muted">
                                            Kuota {guest.quota} orang · /?to={guest.slug}
                                        </p>
                                    </div>
                                    <span
                                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${guest.sent ? badgeClasses.success : badgeClasses.warning
                                            }`}
                                    >
                                        {guest.sent ? "Terkirim" : "Belum dikirim"}
                                    </span>
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2">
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
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => handleDelete(guest)}
                                        className={`${ghostButtonClass} hover:border-rose-500 hover:text-rose-600`}
                                    >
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
