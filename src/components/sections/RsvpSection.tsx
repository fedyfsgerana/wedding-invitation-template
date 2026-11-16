"use client";

import { useEffect, useState } from "react";
import { RsvpForm, type InvitedGuest, type PublicWish } from "@/components/sections/RsvpForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Attendance } from "@/types";

const attendanceLabels: Record<Attendance, string> = {
    hadir: "Hadir",
    tidak_hadir: "Tidak hadir",
    ragu: "Ragu",
};

const attendanceDots: Record<Attendance, string> = {
    hadir: "bg-foreground",
    tidak_hadir: "border border-foreground",
    ragu: "bg-muted",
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
        <section id="ucapan" className="border-t border-border px-6 py-24 sm:px-10 sm:py-32">
            <SectionTitle
                index="07"
                eyebrow="RSVP"
                title="Konfirmasi &amp; doa restu"
                subtitle="Mohon konfirmasi kehadiran Anda dan sampaikan doa terbaik untuk kami."
            />
            <div className="mx-auto grid max-w-5xl items-start gap-12 md:grid-cols-[1fr_1.1fr]">
                <Reveal>
                    {guest ? (
                        <RsvpForm guest={guest} onSubmitted={(wish) => setWishes((current) => [wish, ...current])} />
                    ) : (
                        <div className="rounded-sm border border-border bg-surface p-8 sm:p-10">
                            <p className="text-[11px] tracking-[0.3em] text-muted uppercase">RSVP</p>
                            <p className="mt-4 font-serif text-3xl leading-tight">Gunakan link undangan pribadi Anda.</p>
                            <p className="mt-3 text-sm leading-relaxed text-muted">
                                Konfirmasi kehadiran hanya dapat dilakukan melalui link yang kami kirimkan secara pribadi.
                            </p>
                        </div>
                    )}
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="flex items-end justify-between border-b border-foreground pb-4">
                        <p className="text-[11px] tracking-[0.3em] text-muted uppercase">Ucapan</p>
                        <p className="font-serif text-5xl leading-none tabular-nums">{loading ? "–" : wishes.length}</p>
                    </div>
                    <ul className="max-h-128 divide-y divide-border overflow-y-auto pr-2" aria-live="polite">
                        {loading ? (
                            <li className="py-6 text-sm text-muted">Memuat ucapan...</li>
                        ) : wishes.length === 0 ? (
                            <li className="py-6 text-sm text-muted">Belum ada ucapan. Jadilah yang pertama.</li>
                        ) : (
                            wishes.map((wish) => (
                                <li key={wish.id} className="py-6">
                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                        <p className="font-serif text-2xl leading-tight">{wish.name}</p>
                                        <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] text-muted uppercase">
                                            <span className={`size-2 rounded-full ${attendanceDots[wish.attendance]}`} aria-hidden="true" />
                                            {attendanceLabels[wish.attendance]}
                                        </span>
                                    </div>
                                    <p className="mt-3 text-sm leading-relaxed whitespace-pre-line">{wish.message}</p>
                                    {wish.timestamp && (
                                        <p className="mt-3 text-[11px] text-muted">{timeFormatter.format(new Date(wish.timestamp))}</p>
                                    )}
                                </li>
                            ))
                        )}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
