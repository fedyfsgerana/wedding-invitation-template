"use client";

import { useEffect, useState } from "react";
import { RsvpForm, type InvitedGuest, type PublicWish } from "@/components/sections/RsvpForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Attendance } from "@/types";

const attendanceLabels: Record<Attendance, string> = {
    hadir: "Hadir",
    tidak_hadir: "Tidak hadir",
    ragu: "Masih ragu",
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
        <section id="ucapan" className="px-6 py-20 sm:py-28">
            <SectionTitle
                eyebrow="Wedding Wish"
                title="Ucapan &amp; doa"
                subtitle="Mohon konfirmasi kehadiran Anda dan berikan doa restu untuk kami."
            />
            <div className="mx-auto grid max-w-5xl items-start gap-8 md:grid-cols-2">
                <Reveal>
                    {guest ? (
                        <RsvpForm guest={guest} onSubmitted={(wish) => setWishes((current) => [wish, ...current])} />
                    ) : (
                        <div className="rounded-3xl bg-surface p-8 text-center shadow-sm">
                            <p className="font-script text-4xl text-highlight">Mohon maaf</p>
                            <p className="mt-3 text-sm leading-relaxed text-muted">
                                Konfirmasi kehadiran hanya dapat dilakukan melalui link undangan pribadi yang kami kirimkan.
                            </p>
                        </div>
                    )}
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="rounded-3xl bg-surface p-6 shadow-sm sm:p-8">
                        <div className="flex items-baseline justify-between border-b border-border pb-4">
                            <p className="font-serif text-xl font-medium">Doa dari para tamu</p>
                            <p className="text-xs text-muted">{loading ? "Memuat..." : `${wishes.length} ucapan`}</p>
                        </div>
                        <ul className="mt-2 max-h-112 divide-y divide-border overflow-y-auto pr-1" aria-live="polite">
                            {!loading && wishes.length === 0 && (
                                <li className="py-8 text-center text-sm text-muted">Belum ada ucapan. Jadilah yang pertama.</li>
                            )}
                            {wishes.map((wish) => (
                                <li key={wish.id} className="flex gap-3 py-4">
                                    <span
                                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand font-serif text-lg font-medium text-highlight"
                                        aria-hidden="true"
                                    >
                                        {wish.name.charAt(0).toUpperCase()}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-medium">{wish.name}</p>
                                            <span className="rounded-full bg-sand px-2.5 py-0.5 text-[10px] font-medium text-highlight">
                                                {attendanceLabels[wish.attendance]}
                                            </span>
                                        </div>
                                        <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-line text-muted">{wish.message}</p>
                                        {wish.timestamp && (
                                            <p className="mt-1.5 text-[11px] text-muted/80">{timeFormatter.format(new Date(wish.timestamp))}</p>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
