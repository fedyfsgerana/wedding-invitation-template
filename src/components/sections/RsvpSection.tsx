"use client";

import { useEffect, useState } from "react";
import { RsvpForm, type InvitedGuest, type PublicWish } from "@/components/sections/RsvpForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Attendance } from "@/types";

const attendanceLabels: Record<Attendance, string> = {
    hadir: "Hadir",
    tidak_hadir: "Tidak Hadir",
    ragu: "Masih Ragu",
};

const badgeClasses: Record<Attendance, string> = {
    hadir: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    tidak_hadir: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
    ragu: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
};

const timeFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" });

export function RsvpSection({ guest }: { guest: InvitedGuest | null }) {
    const [wishes, setWishes] = useState<PublicWish[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        fetch("/api/wishes", { signal: controller.signal })
            .then((response) => (response.ok ? response.json() : { wishes: [] }))
            .then((data: { wishes?: PublicWish[] }) => setWishes(data.wishes ?? []))
            .catch(() => undefined)
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, []);

    return (
        <section id="ucapan" className="bg-accent-soft/40 px-6 py-20">
            <SectionTitle
                eyebrow="Doa restu"
                title="RSVP &amp; Ucapan"
                subtitle="Konfirmasi kehadiran dan sampaikan doa terbaik untuk kami."
            />
            <div className="mx-auto grid max-w-4xl items-start gap-6 md:grid-cols-2">
                <Reveal>
                    {guest ? (
                        <RsvpForm guest={guest} onSubmitted={(wish) => setWishes((current) => [wish, ...current])} />
                    ) : (
                        <div className="rounded-3xl border border-border bg-surface p-6 text-center text-sm leading-relaxed text-muted shadow-sm">
                            Konfirmasi kehadiran hanya dapat dilakukan melalui link undangan pribadi yang kami kirimkan.
                        </div>
                    )}
                </Reveal>
                <Reveal delay={0.1}>
                    <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm">
                        <p className="text-sm font-medium">{wishes.length} ucapan</p>
                        <ul className="mt-4 max-h-112 space-y-3 overflow-y-auto pr-1" aria-live="polite">
                            {loading ? (
                                <li className="text-sm text-muted">Memuat ucapan...</li>
                            ) : wishes.length === 0 ? (
                                <li className="text-sm text-muted">Belum ada ucapan. Jadilah yang pertama.</li>
                            ) : (
                                wishes.map((wish) => (
                                    <li key={wish.id} className="rounded-2xl bg-background p-4">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-semibold">{wish.name}</p>
                                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeClasses[wish.attendance]}`}>
                                                {attendanceLabels[wish.attendance]}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm leading-relaxed whitespace-pre-line">{wish.message}</p>
                                        {wish.timestamp && (
                                            <p className="mt-2 text-[11px] text-muted">{timeFormatter.format(new Date(wish.timestamp))}</p>
                                        )}
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
