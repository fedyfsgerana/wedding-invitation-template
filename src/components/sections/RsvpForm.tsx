"use client";

import { Loader2, Send } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import Confetti from "react-confetti";
import { useToast } from "@/components/providers/ToastProvider";
import { notch, NotchedPanel } from "@/components/ui/Filigree";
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

const confettiColors = ["#d4af6a", "#c9a24b", "#fff8f0", "#6e1414", "#f3dca0"];

const labelClass = "text-xs font-semibold tracking-[0.2em] text-gold uppercase";

const fieldClass =
    "mt-2 w-full rounded-sm border border-gold/50 bg-maroon-dark/60 px-4 py-3 text-base text-foreground transition placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/30 focus:outline-none disabled:opacity-60";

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
            toast.success("Terima kasih! Konfirmasi Anda berhasil terkirim");
        } catch {
            toast.error("Koneksi bermasalah. Silakan coba lagi.");
        } finally {
            setSending(false);
        }
    }

    if (submitted) {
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
                    <p className="mt-4 text-base leading-relaxed text-muted">Konfirmasi dan doa restu Anda sudah kami terima.</p>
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
                            value={guestCount}
                            disabled={sending}
                            onChange={(event) => setGuestCount(Number(event.target.value))}
                            wrapperClassName="mt-2 [&_svg]:text-gold"
                            className="rounded-sm border-gold/50 bg-maroon-dark/60 py-3 text-base focus:border-gold focus:ring-gold/30"
                        >
                            {Array.from({ length: guest.quota }, (_, index) => index + 1).map((count) => (
                                <option key={count} value={count} className="bg-maroon-dark">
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
