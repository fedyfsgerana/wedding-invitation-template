"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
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
    { value: "ragu", label: "Masih Ragu" },
];

const maxMessageLength = 500;

const fieldClass =
    "mt-2 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

export function RsvpForm({ guest, onSubmitted }: RsvpFormProps) {
    const [attendance, setAttendance] = useState<Attendance>("hadir");
    const [guestCount, setGuestCount] = useState(1);
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [feedback, setFeedback] = useState("");
    const [showConfetti, setShowConfetti] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
            setFeedback("Terima kasih atas konfirmasi dan doa restunya.");
            setMessage("");
            setShowConfetti(attendance === "hadir");
        } catch {
            setStatus("error");
            setFeedback("Koneksi bermasalah. Silakan coba lagi.");
        }
    }

    if (status === "success") {
        return (
            <div className="rounded-3xl border border-border bg-surface p-6 text-center shadow-sm">
                {showConfetti && (
                    <Confetti
                        recycle={false}
                        numberOfPieces={250}
                        onConfettiComplete={() => setShowConfetti(false)}
                        style={{ position: "fixed", inset: 0, zIndex: 80, pointerEvents: "none" }}
                    />
                )}
                <p className="font-script text-4xl text-accent">Terima kasih</p>
                <p className="mt-2 text-sm text-muted" role="status">
                    {feedback}
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-border bg-surface p-6 shadow-sm">
            <div>
                <p className="text-sm text-muted">Nama</p>
                <p className="mt-1 font-semibold">{guest.name}</p>
            </div>

            <fieldset>
                <legend className="text-sm font-medium">Konfirmasi kehadiran</legend>
                <div className="mt-2 grid grid-cols-3 gap-2">
                    {attendanceOptions.map((option) => {
                        const selected = attendance === option.value;
                        return (
                            <label
                                key={option.value}
                                className={`cursor-pointer rounded-xl border px-2 py-2.5 text-center text-xs font-semibold transition has-focus-visible:ring-2 has-focus-visible:ring-accent/40 ${selected ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent"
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
                    <label htmlFor="guest-count" className="text-sm font-medium">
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
                <label htmlFor="wish-message" className="text-sm font-medium">
                    Ucapan dan doa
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
                <p className="mt-1 text-right text-xs text-muted tabular-nums">
                    {message.length}/{maxMessageLength}
                </p>
            </div>

            {status === "error" && (
                <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
                    {feedback}
                </p>
            )}

            <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-60"
            >
                <Send className="size-4" aria-hidden="true" />
                {status === "sending" ? "Mengirim..." : "Kirim"}
            </button>
        </form>
    );
}
