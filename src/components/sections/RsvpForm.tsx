"use client";

import { Send } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import Confetti from "react-confetti";
import { useToast } from "@/components/providers/ToastProvider";
import { Ornament } from "@/components/ui/Ornament";
import { Select } from "@/components/ui/Select";
import { MAX_WISH_LENGTH } from "@/lib/limits";
import type { Attendance, Wish } from "@/types";

export type PublicWish = Omit<Wish, "guestCount">;

export type InvitedGuest = {
    slug: string;
    name: string;
    quota: number;
};

type RsvpFormProps = {
    guest: InvitedGuest;
    onSubmitted: (wish: PublicWish) => void;
};

const attendanceOptions: { value: Attendance; label: string }[] = [
    { value: "hadir", label: "Hadir" },
    { value: "tidak_hadir", label: "Tidak Hadir" },
    { value: "ragu", label: "Masih Ragu" },
];

const confettiColors = ["#8a7663", "#a89c8c", "#ddd5c9", "#efeae2", "#3b3936"];

const labelClass = "text-xs font-medium tracking-[0.15em] text-muted uppercase";

const fieldClass =
    "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition placeholder:text-muted/70 focus:border-highlight focus:ring-2 focus:ring-highlight/20 focus:outline-none";

export function RsvpForm({ guest, onSubmitted }: RsvpFormProps) {
    const toast = useToast();
    const [attendance, setAttendance] = useState<Attendance>("hadir");
    const [guestCount, setGuestCount] = useState(1);
    const [message, setMessage] = useState("");
    const [sending, setSending] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    const remaining = MAX_WISH_LENGTH - message.length;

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
                    guestCount: attendance === "tidak_hadir" ? 0 : guestCount,
                }),
            });
            const data = await response.json();
            if (!response.ok) {
                toast.error(data.error ?? "Gagal mengirim ucapan");
                return;
            }
            onSubmitted(data.wish);
            setSubmitted(true);
            setMessage("");
            setShowConfetti(attendance === "hadir");
            toast.success("Terima kasih! Ucapan Anda berhasil terkirim");
        } catch {
            toast.error("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setSending(false);
        }
    }

    const cardClass = "relative rounded-3xl bg-surface p-6 shadow-sm sm:p-8";
    const innerFrame = (
        <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-ornament/40" aria-hidden="true" />
    );

    if (submitted) {
        return (
            <div className={`${cardClass} text-center`}>
                {innerFrame}
                {showConfetti && (
                    <Confetti
                        recycle={false}
                        numberOfPieces={220}
                        colors={confettiColors}
                        onConfettiComplete={() => setShowConfetti(false)}
                        style={{ position: "fixed", inset: 0, zIndex: 80, pointerEvents: "none" }}
                    />
                )}
                <div className="relative py-6">
                    <p className="font-script text-5xl text-highlight">Terima kasih</p>
                    <Ornament className="mx-auto mt-3 w-32 text-ornament" />
                    <p className="mt-4 text-sm leading-relaxed text-muted">Konfirmasi dan doa restu Anda sudah kami terima.</p>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className={cardClass}>
            {innerFrame}
            <div className="relative space-y-6">
                <div className="text-center">
                    <p className="text-xs text-muted">Konfirmasi atas nama</p>
                    <p className="mt-1 font-serif text-2xl font-medium">{guest.name}</p>
                </div>

                <fieldset>
                    <legend className={labelClass}>Kehadiran</legend>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                        {attendanceOptions.map((option) => {
                            const selected = attendance === option.value;
                            return (
                                <label
                                    key={option.value}
                                    className={`cursor-pointer rounded-full border px-2 py-2.5 text-center text-xs font-medium transition has-focus-visible:ring-2 has-focus-visible:ring-highlight/30 ${selected
                                        ? "border-accent bg-accent text-accent-foreground"
                                        : "border-border bg-background hover:border-highlight"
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
                            value={guestCount}
                            onChange={(event) => setGuestCount(Number(event.target.value))}
                            wrapperClassName="mt-2"
                            className="py-3"
                        >
                            {Array.from({ length: guest.quota }, (_, index) => index + 1).map((count) => (
                                <option key={count} value={count}>
                                    {count} orang
                                </option>
                            ))}
                        </Select>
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
                        maxLength={MAX_WISH_LENGTH}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder="Masukkan ucapan dan doa untuk kedua mempelai"
                        aria-describedby="wish-counter"
                        className={`${fieldClass} resize-none`}
                    />
                    <p
                        id="wish-counter"
                        className={`mt-1.5 text-right text-[11px] tabular-nums ${remaining <= 10 ? "text-highlight" : "text-muted"}`}
                    >
                        {message.length}/{MAX_WISH_LENGTH}
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-accent-foreground uppercase shadow-lg shadow-black/10 transition hover:opacity-90 disabled:opacity-60"
                >
                    <Send className="size-4" aria-hidden="true" />
                    {sending ? "Mengirim..." : "Kirim Ucapan"}
                </button>
            </div>
        </form>
    );
}
