"use client";

import { Loader2, Send } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import Confetti from "react-confetti";
import { useToast } from "@/components/providers/ToastProvider";
import { notch, NotchedPanel } from "@/components/ui/Filigree";
import { Ornament } from "@/components/ui/Ornament";
import { Select } from "@/components/ui/Select";
import { MAX_WISH_LENGTH } from "@/lib/limits";
import type { Attendance, Wish, WishStatus } from "@/types";

export type PublicWish = Omit<Wish, "guestCount">;

export type InvitedGuest = {
    slug: string;
    name: string;
    quota: number;
};

type RsvpFormProps = {
    guest: InvitedGuest;
    status: WishStatus | null;
    onSubmitted: (wish: PublicWish, status: WishStatus) => void;
};

const attendanceOptions: { value: Attendance; label: string }[] = [
    { value: "hadir", label: "Hadir" },
    { value: "tidak_hadir", label: "Tidak Hadir" },
    { value: "ragu", label: "Masih Ragu" },
];

const confettiColors = ["#d4af6a", "#c9a24b", "#fff8f0", "#6e1414", "#f3dca0"];

const labelClass = "text-xs font-semibold tracking-[0.2em] text-gold uppercase";

const fieldClass =
    "mt-2 w-full rounded-sm border border-gold/50 bg-maroon-dark/60 px-4 py-3 text-base text-foreground transition placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/30 focus:outline-none disabled:opacity-60";

export function RsvpForm({ guest, status, onSubmitted }: RsvpFormProps) {
    const toast = useToast();
    const [attendance, setAttendance] = useState<Attendance>("hadir");
    const [guestCount, setGuestCount] = useState(1);
    const [message, setMessage] = useState("");
    const [sending, setSending] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    const remaining = MAX_WISH_LENGTH - message.length;
    const limit = status?.limit ?? guest.quota;
    const sentCount = status?.sent ?? 0;
    const finished = status !== null && status.sent >= status.limit;
    const minCount = status && status.guestsUsed > 0 ? 0 : 1;
    const maxCount = status ? status.guestsRemaining : guest.quota;
    const selectedCount = Math.min(Math.max(guestCount, minCount), maxCount);
    const countOptions = Array.from({ length: Math.max(maxCount - minCount + 1, 1) }, (_, index) => minCount + index);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (sending) return;
        if (!message.trim()) {
            toast.error("Ucapan tidak boleh kosong");
            return;
        }
        setSending(true);

        try {
            const response = await fetch("/api/wishes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    slug: guest.slug,
                    message,
                    attendance,
                    guestCount: attendance === "tidak_hadir" ? 0 : selectedCount,
                }),
            });
            const data = await response.json();
            if (!response.ok) {
                toast.error(data.error ?? "Gagal mengirim ucapan");
                return;
            }
            if (!data.wish || !data.status) {
                toast.error("Ucapan belum tersimpan. Silakan coba lagi.");
                return;
            }
            onSubmitted(data.wish, data.status);
            setSubmitted(true);
            setMessage("");
            setShowConfetti(attendance === "hadir");
            toast.success(
                data.status.limit > 1
                    ? `Terima kasih! Ucapan ${data.status.sent} dari ${data.status.limit} berhasil terkirim`
                    : "Terima kasih! Konfirmasi Anda berhasil terkirim",
            );
        } catch {
            toast.error("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setSending(false);
        }
    }

    if (submitted || finished) {
        return (
            <NotchedPanel contentClassName="px-6 py-7 text-center">
                {showConfetti && (
                    <Confetti
                        recycle={false}
                        numberOfPieces={240}
                        colors={confettiColors}
                        onConfettiComplete={() => setShowConfetti(false)}
                        style={{ position: "fixed", inset: 0, zIndex: 80, pointerEvents: "none" }}
                    />
                )}
                <div className="py-6">
                    <p className="text-gold-gradient font-script text-5xl">Terima kasih</p>
                    <Ornament className="mx-auto mt-3 w-40 text-gold" />
                    <p className="mt-4 text-base leading-relaxed text-muted">
                        {submitted
                            ? "Konfirmasi dan doa restu Anda sudah kami terima."
                            : "Kuota ucapan untuk undangan ini sudah terpakai."}
                    </p>
                    {limit > 1 && (
                        <p className="mt-2 text-sm text-gold">
                            Ucapan terkirim {sentCount} dari {limit}
                        </p>
                    )}
                    {submitted && !finished && (
                        <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="mt-6 rounded-full border border-gold/60 px-6 py-2.5 text-sm font-semibold text-gold transition hover:border-gold active:scale-95"
                        >
                            Kirim ucapan lagi
                        </button>
                    )}
                </div>
            </NotchedPanel>
        );
    }

    return (
        <NotchedPanel>
            <form onSubmit={handleSubmit} aria-busy={sending} className="space-y-6">
                <div className="text-center">
                    <p className="text-base leading-relaxed text-muted">Kehadiran Anda adalah sukacita bagi kami.</p>
                    <p className="mt-3 text-sm text-muted">Konfirmasi atas nama</p>
                    <p className="font-serif text-2xl font-semibold text-gold">{guest.name}</p>
                    {limit > 1 && (
                        <p className="mt-1 text-xs text-muted">
                            Ucapan ke-{sentCount + 1} dari {limit}
                        </p>
                    )}
                </div>

                <fieldset disabled={sending}>
                    <legend className={labelClass}>Kehadiran</legend>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                        {attendanceOptions.map((option) => {
                            const selected = attendance === option.value;
                            return (
                                <label
                                    key={option.value}
                                    className={`cursor-pointer rounded-full border px-2 py-2.5 text-center text-sm font-semibold transition active:scale-95 has-focus-visible:ring-2 has-focus-visible:ring-gold/40 ${selected
                                        ? "bg-gold-gradient border-gold text-maroon-dark"
                                        : "border-gold/50 text-gold hover:border-gold"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="attendance"
                                        value={option.value}
                                        checked={selected}
                                        onChange={() => setAttendance(option.value)}
                                        className="sr-only"
                                    />
                                    {option.label}
                                </label>
                            );
                        })}
                    </div>
                </fieldset>

                {attendance !== "tidak_hadir" && (
                    <div>
                        <label htmlFor="guest-count" className={labelClass}>
                            Jumlah tamu
                        </label>
                        <Select
                            id="guest-count"
                            value={selectedCount}
                            disabled={sending}
                            onChange={(event) => setGuestCount(Number(event.target.value))}
                            wrapperClassName="mt-2 [&_svg]:text-gold"
                            className="rounded-sm border-gold/50 bg-maroon-dark/60 py-3 text-base focus:border-gold focus:ring-gold/30"
                        >
                            {countOptions.map((count) => (
                                <option key={count} value={count} className="bg-maroon-dark">
                                    {count === 0 ? "0 orang (hanya ucapan)" : `${count} orang`}
                                </option>
                            ))}
                        </Select>
                        {status && status.sent > 0 && (
                            <p className="mt-1.5 text-xs text-muted">Sisa jatah tamu: {status.guestsRemaining} orang</p>
                        )}
                    </div>
                )}

                <div>
                    <label htmlFor="wish-message" className={labelClass}>
                        Ucapan &amp; doa
                    </label>
                    <textarea
                        id="wish-message"
                        required
                        rows={3}
                        disabled={sending}
                        maxLength={MAX_WISH_LENGTH}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder="Masukkan ucapan dan doa untuk kedua mempelai"
                        aria-describedby="wish-counter"
                        className={`${fieldClass} resize-none`}
                    />
                    <p
                        id="wish-counter"
                        className={`mt-1.5 text-right text-xs tabular-nums ${remaining <= 10 ? "text-gold" : "text-muted"}`}
                    >
                        {message.length}/{MAX_WISH_LENGTH}
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={sending}
                    aria-busy={sending}
                    style={{ clipPath: notch(10) }}
                    className="bg-gold-gradient inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold tracking-[0.18em] text-maroon-dark uppercase transition hover:brightness-110 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
                >
                    {sending ? (
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    ) : (
                        <Send className="size-4" aria-hidden="true" />
                    )}
                    {sending ? "Mengirim..." : "Konfirmasi Kehadiran"}
                </button>
            </form>
        </NotchedPanel>
    );
}