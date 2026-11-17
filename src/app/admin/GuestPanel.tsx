"use client";

import { Check, ChevronDown, Copy, Loader2, MessageCircle, Plus, Search, Send, Trash2, Undo2, X } from "lucide-react";
import { useMemo, useState, type Dispatch, type SetStateAction, type SubmitEvent } from "react";
import { useConfirm } from "@/components/providers/ConfirmProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { copyText } from "@/lib/clipboard";
import { guestLink } from "@/lib/format";
import { DEFAULT_GUEST_QUOTA, MAX_GUEST_NAME_LENGTH, MAX_GUEST_QUOTA } from "@/lib/limits";
import { whatsappShareUrl } from "@/lib/shareMessage";
import type { Guest } from "@/types";
import { useAdminApi } from "./adminApi";
import { Pagination } from "./Pagination";
import {
    avatarClass,
    badgeBaseClass,
    badgeClasses,
    dangerButtonClass,
    fieldClass,
    ghostButtonClass,
    inkClass,
    labelClass,
    mutedClass,
    nativeSelectClass,
    primaryButtonClass,
    whatsappButtonClass,
} from "./ui";

type Filter = "semua" | "terkirim" | "belum";

type BusyAction = "share" | "toggle" | "delete";

type GuestPanelProps = {
    guests: Guest[];
    setGuests: Dispatch<SetStateAction<Guest[]>>;
};

const pageSize = 10;

function Spinner() {
    return <Loader2 className="size-4 animate-spin" aria-hidden="true" />;
}

export function GuestPanel({ guests, setGuests }: GuestPanelProps) {
    const toast = useToast();
    const confirm = useConfirm();
    const api = useAdminApi();
    const [name, setName] = useState("");
    const [quota, setQuota] = useState(DEFAULT_GUEST_QUOTA);
    const [adding, setAdding] = useState(false);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState<Filter>("semua");
    const [page, setPage] = useState(1);
    const [busy, setBusy] = useState<{ id: string; action: BusyAction } | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const sentCount = guests.filter((guest) => guest.sent).length;

    const filteredGuests = useMemo(() => {
        const keyword = query.trim().toLowerCase();
        return guests.filter((guest) => {
            const matchesFilter = filter === "semua" || (filter === "terkirim" ? guest.sent : !guest.sent);
            const matchesKeyword =
                !keyword || guest.name.toLowerCase().includes(keyword) || guest.slug.includes(keyword);
            return matchesFilter && matchesKeyword;
        });
    }, [guests, query, filter]);

    const totalPages = Math.max(1, Math.ceil(filteredGuests.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const pageGuests = filteredGuests.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const firstIndex = filteredGuests.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const lastIndex = (currentPage - 1) * pageSize + pageGuests.length;

    function handleQueryChange(value: string) {
        setQuery(value);
        setPage(1);
    }

    function handleFilterChange(value: Filter) {
        setFilter(value);
        setPage(1);
    }

    async function handleAdd(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (adding) return;
        setAdding(true);
        const result = await api.addGuest(name, quota);
        setAdding(false);
        if (!result.ok) {
            toast.error(result.error);
            return;
        }
        setGuests((current) => [...current, result.data]);
        setName("");
        setQuota(DEFAULT_GUEST_QUOTA);
        toast.success(`${result.data.name} berhasil ditambahkan`);
    }

    async function updateSent(guest: Guest, sent: boolean, successMessage: string, action: BusyAction) {
        setBusy({ id: guest.id, action });
        const result = await api.setGuestSent(guest.id, sent);
        setBusy(null);
        if (!result.ok) {
            toast.error(result.error);
            return;
        }
        setGuests((current) => current.map((item) => (item.id === guest.id ? { ...item, sent } : item)));
        toast.success(successMessage);
    }

    async function handleShare(guest: Guest) {
        window.open(whatsappShareUrl(guest.name, guest.slug), "_blank", "noopener,noreferrer");
        if (guest.sent) {
            toast.info(`WhatsApp dibuka untuk ${guest.name}`);
            return;
        }
        await updateSent(guest, true, `Undangan ${guest.name} dibagikan dan ditandai terkirim`, "share");
    }

    function handleToggleSent(guest: Guest) {
        return updateSent(
            guest,
            !guest.sent,
            guest.sent ? `${guest.name} ditandai belum dikirim` : `${guest.name} ditandai terkirim`,
            "toggle",
        );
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

    async function handleDelete(guest: Guest) {
        const confirmed = await confirm({
            title: "Hapus tamu?",
            message: `${guest.name} akan dihapus dari daftar tamu dan link undangannya tidak bisa dibuka lagi.`,
            confirmLabel: "Hapus",
        });
        if (!confirmed) return;
        setBusy({ id: guest.id, action: "delete" });
        const result = await api.deleteGuest(guest.id);
        setBusy(null);
        if (!result.ok) {
            toast.error(result.error);
            return;
        }
        setGuests((current) => current.filter((item) => item.id !== guest.id));
        toast.success(`${guest.name} berhasil dihapus`);
    }

    return (
        <div className="space-y-4">
            <form onSubmit={handleAdd} className="rounded-xl border border-[#e7dccf] bg-[#faf6f1] p-4">
                <p className="text-[15px] font-semibold">Tambah tamu</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_7rem_auto] sm:items-end">
                    <div>
                        <label htmlFor="guest-name" className={labelClass}>
                            Nama tamu
                        </label>
                        <input
                            id="guest-name"
                            required
                            disabled={adding}
                            maxLength={MAX_GUEST_NAME_LENGTH}
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Masukkan nama tamu"
                            className={`mt-1.5 ${fieldClass} disabled:opacity-60`}
                        />
                    </div>
                    <div>
                        <label htmlFor="guest-quota" className={labelClass}>
                            Kuota (orang)
                        </label>
                        <input
                            id="guest-quota"
                            type="number"
                            min={1}
                            max={MAX_GUEST_QUOTA}
                            required
                            disabled={adding}
                            value={quota || ""}
                            onChange={(event) => setQuota(Number(event.target.value))}
                            placeholder="Masukkan kuota"
                            className={`mt-1.5 ${fieldClass} disabled:opacity-60`}
                        />
                    </div>
                    <button type="submit" disabled={adding} aria-busy={adding} className={`${primaryButtonClass} h-11`}>
                        {adding ? <Spinner /> : <Plus className="size-4" aria-hidden="true" />}
                        {adding ? "Menyimpan..." : "Tambah"}
                    </button>
                </div>
                <p className={`mt-2 text-xs ${mutedClass}`}>
                    Kuota adalah jumlah orang maksimal yang bisa dikonfirmasi lewat satu link, 1 sampai {MAX_GUEST_QUOTA} orang.
                </p>
            </form>

            <div className="grid gap-3 sm:grid-cols-[1fr_14rem]">
                <div className="relative">
                    <Search
                        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#6b5a55]"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        aria-label="Cari nama atau link tamu"
                        placeholder="Cari nama atau link tamu"
                        value={query}
                        onChange={(event) => handleQueryChange(event.target.value)}
                        className={`${fieldClass} pr-10 pl-10 [&::-webkit-search-cancel-button]:hidden`}
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => handleQueryChange("")}
                            aria-label="Hapus pencarian"
                            className="absolute top-1/2 right-2.5 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-[#6b5a55] transition hover:bg-[#f5efe8] hover:text-[#2b1a17] active:scale-95"
                        >
                            <X className="size-4" aria-hidden="true" />
                        </button>
                    )}
                </div>
                <div className="relative">
                    <select
                        aria-label="Filter status kirim"
                        value={filter}
                        onChange={(event) => handleFilterChange(event.target.value as Filter)}
                        className={nativeSelectClass}
                    >
                        <option value="semua">Semua status ({guests.length})</option>
                        <option value="belum">Belum dikirim ({guests.length - sentCount})</option>
                        <option value="terkirim">Sudah dikirim ({sentCount})</option>
                    </select>
                    <ChevronDown
                        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#6b5a55]"
                        aria-hidden="true"
                    />
                </div>
            </div>

            <p className={`text-[13px] ${mutedClass}`}>
                {filteredGuests.length === 0
                    ? `0 dari ${guests.length} tamu`
                    : `Menampilkan ${firstIndex}–${lastIndex} dari ${filteredGuests.length} tamu`}
            </p>

            {pageGuests.length === 0 ? (
                <p className={`rounded-xl border border-dashed border-[#d9cbbb] py-10 text-center text-sm ${mutedClass}`}>
                    {guests.length === 0 ? "Belum ada tamu." : "Tidak ada tamu yang cocok dengan pencarian."}
                </p>
            ) : (
                <ul className="space-y-2">
                    {pageGuests.map((guest) => {
                        const rowAction = busy && busy.id === guest.id ? busy.action : null;
                        const rowBusy = rowAction !== null;
                        const copied = copiedId === guest.id;
                        return (
                            <li
                                key={guest.id}
                                aria-busy={rowBusy}
                                className={`flex flex-col gap-3 rounded-xl border px-4 py-3 transition md:flex-row md:items-center ${guest.sent ? "border-[#cfe6d3] bg-[#f3faf4]" : "border-[#e7dccf] bg-white"
                                    } ${rowBusy ? "opacity-80" : ""}`}
                            >
                                <div className="flex min-w-0 flex-1 items-center gap-3">
                                    {guest.sent ? (
                                        <span
                                            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1f7a43] text-white"
                                            aria-hidden="true"
                                        >
                                            <Check className="size-4.5" />
                                        </span>
                                    ) : (
                                        <span className={avatarClass} aria-hidden="true">
                                            {guest.name.charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className={`truncate text-[15px] font-semibold ${inkClass}`}>{guest.name}</p>
                                            <span className={`${badgeBaseClass} ${guest.sent ? badgeClasses.sent : badgeClasses.pending}`}>
                                                {guest.sent ? "Terkirim" : "Belum dikirim"}
                                            </span>
                                        </div>
                                        <p className={`mt-0.5 truncate text-[13px] ${mutedClass}`}>
                                            {guest.quota} orang · /?to={guest.slug}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 pl-13 md:pl-0">
                                    <button
                                        type="button"
                                        disabled={rowBusy}
                                        onClick={() => handleShare(guest)}
                                        className={guest.sent ? ghostButtonClass : whatsappButtonClass}
                                    >
                                        {rowAction === "share" ? <Spinner /> : <MessageCircle className="size-4" aria-hidden="true" />}
                                        {guest.sent ? "Kirim ulang" : "WhatsApp"}
                                    </button>
                                    <button
                                        type="button"
                                        disabled={rowBusy}
                                        onClick={() => handleCopy(guest)}
                                        className={ghostButtonClass}
                                    >
                                        {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                                        {copied ? "Tersalin" : "Salin link"}
                                    </button>
                                    <button
                                        type="button"
                                        disabled={rowBusy}
                                        onClick={() => handleToggleSent(guest)}
                                        aria-label={guest.sent ? `Tandai ${guest.name} belum dikirim` : `Tandai ${guest.name} terkirim`}
                                        className={ghostButtonClass}
                                    >
                                        {rowAction === "toggle" ? (
                                            <Spinner />
                                        ) : guest.sent ? (
                                            <Undo2 className="size-4" aria-hidden="true" />
                                        ) : (
                                            <Send className="size-4" aria-hidden="true" />
                                        )}
                                        <span className="hidden sm:inline">{guest.sent ? "Batal" : "Tandai"}</span>
                                    </button>
                                    <button
                                        type="button"
                                        disabled={rowBusy}
                                        onClick={() => handleDelete(guest)}
                                        aria-label={`Hapus ${guest.name}`}
                                        className={dangerButtonClass}
                                    >
                                        {rowAction === "delete" ? <Spinner /> : <Trash2 className="size-4" aria-hidden="true" />}
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}

            <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
        </div>
    );
}
