"use client";

import { ArrowRight } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import Confetti from "react-confetti";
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

type Status = "idle" | "sending" | "success" | "error";

const attendanceOptions: { value: Attendance; label: string }[] = [
    { value: "hadir", label: "Hadir" },
    { value: "tidak_hadir", label: "Tidak Hadir" },
    { value: "ragu", label: "Ragu" },
];

const maxMessageLength = 500;

const confettiColors = ["#1a1a1a", "#6b6b6b", "#c9c9c5", "#ffffff"];

const labelClass = "text-[11px] tracking-[0.3em] text-muted uppercase";

const fieldClass =
    "mt-2 w-full rounded-none border-0 border-b border-border bg-transparent px-0 py-3 text-base transition placeholder:text-muted/60 focus:border-foreground focus:ring-0 focus:outline-none";

export function RsvpForm({ guest, onSubmitted }: RsvpFormProps) {
    const [attendance, setAttendance] = useState<Attendance>("hadir");
    const [guestCount, setGuestCount] = useState(1);
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [feedback, setFeedback] = useState("");
    const [showConfetti, setShowConfetti] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        if (status === "sending") return;
        setStatus("sending");
        setFeedback("");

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
                setStatus("error");
                setFeedback(data.error ?? "Gagal mengirim ucapan");
                return;
            }
            onSubmitted(data.wish);
            setStatus("success");
            setFeedback("Konfirmasi dan doa restu Anda sudah kami terima.");
            setMessage("");
            setShowConfetti(attendance === "hadir");
        } catch {
            setStatus("error");
            setFeedback("Koneksi bermasalah. Silakan coba lagi.");
        }
    }

    if (status === "success") {
        return (
            <div className="rounded-sm border border-border bg-surface p-8 sm:p-10">
                {showConfetti && (
                    <Confetti
                        recycle={false}
                        numberOfPieces={220}
                        colors={confettiColors}
                        onConfettiComplete={() => setShowConfetti(false)}
                        style={{ position: "fixed", inset: 0, zIndex: 80, pointerEvents: "none" }}
                    />
                )}
                <p className={labelClass}>Terkirim</p>
                <p className="mt-4 font-serif text-5xl leading-none">Terima kasih.</p>
                <p className="mt-4 text-sm leading-relaxed text-muted" role="status">
                    {feedback}
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8 rounded-sm border border-border bg-surface p-6 sm:p-10">
            <div>
                <p className={labelClass}>Nama</p>
                <p className="mt-2 font-serif text-3xl leading-tight">{guest.name}</p>
            </div>

            <fieldset>
                <legend className={labelClass}>Kehadiran</legend>
                <div className="mt-3 grid grid-cols-3 gap-1 rounded-full border border-foreground p-1">
                    {attendanceOptions.map((option) => {
                        const selected = attendance === option.value;
                        return (
                            <label
                                key={option.value}
                                className={`cursor-pointer rounded-full px-2 py-2.5 text-center text-[11px] font-semibold tracking-[0.12em] uppercase transition has-focus-visible:ring-2 has-focus-visible:ring-foreground/40 ${selected ? "bg-foreground text-background" : "hover:bg-accent-soft"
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
                    <select
                        id="guest-count"
                        value={guestCount}
                        onChange={(event) => setGuestCount(Number(event.target.value))}
                        className={fieldClass}
                    >
                        {Array.from({ length: guest.quota }, (_, index) => index + 1).map((count) => (
                            <option key={count} value={count}>
                                {count} orang
                            </option>
                        ))}
                    </select>
                </div>
            )}

            <div>
                <label htmlFor="wish-message" className={labelClass}>
                    Ucapan &amp; doa
                </label>
                <textarea
                    id="wish-message"
                    required
                    rows={4}
                    maxLength={maxMessageLength}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tulis ucapan dan doa terbaik"
                    className={`${fieldClass} resize-none`}
                />
                <p className="mt-2 text-right text-[11px] text-muted tabular-nums">
                    {message.length}/{maxMessageLength}
                </p>
            </div>

            {status === "error" && (
                <p role="alert" className="border-l-2 border-foreground pl-3 text-sm">
                    {feedback}
                </p>
            )}

            <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-foreground px-6 py-4 text-[11px] font-semibold tracking-[0.25em] text-background uppercase transition hover:opacity-85 disabled:opacity-50"
            >
                {status === "sending" ? "Mengirim..." : "Kirim Konfirmasi"}
                <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </button>
        </form>
    );
}
