"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { RsvpForm, type InvitedGuest, type PublicWish } from "@/components/sections/RsvpForm";
import { GoldPanel } from "@/components/ui/Ornament";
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

    const recap = [
        { label: "Hadir", value: wishes.filter((wish) => wish.attendance === "hadir").length },
        { label: "Tidak Hadir", value: wishes.filter((wish) => wish.attendance === "tidak_hadir").length },
        { label: "Masih Ragu", value: wishes.filter((wish) => wish.attendance === "ragu").length },
        { label: "Ucapan", value: wishes.length },
    ];

    return (
        <section id="ucapan" className="px-4 py-20 sm:px-6 sm:py-24">
            <SectionTitle
                title="RSVP"
                icon={<Heart className="size-5 fill-current" aria-hidden="true" />}
                subtitle="Mohon konfirmasi kehadiran Anda dan berikan doa restu untuk kami."
            />
            <div className="mx-auto grid max-w-5xl items-start gap-6 md:grid-cols-2">
                <Reveal>
                    {guest ? (
                        <RsvpForm guest={guest} onSubmitted={(wish) => setWishes((current) => [wish, ...current])} />
                    ) : (
                        <GoldPanel innerClassName="text-center">
                            <p className="text-gold-gradient font-script text-4xl">Mohon maaf</p>
                            <p className="mt-3 text-base leading-relaxed text-muted">
                                Konfirmasi kehadiran hanya dapat dilakukan melalui link undangan pribadi yang kami kirimkan.
                            </p>
                        </GoldPanel>
                    )}
                </Reveal>

                <Reveal delay={0.1}>
                    <GoldPanel>
                        <p className="text-center font-serif text-xl font-bold tracking-[0.15em] text-gold uppercase">Wedding Wish</p>
                        <div className="mt-4 grid grid-cols-4 gap-2">
                            {recap.map((item) => (
                                <div key={item.label} className="rounded-sm border border-gold/40 py-2 text-center">
                                    <p className="font-serif text-2xl font-semibold tabular-nums">{loading ? "–" : item.value}</p>
                                    <p className="text-[10px] font-semibold tracking-wider text-gold uppercase">{item.label}</p>
                                </div>
                            ))}
                        </div>
                        <ul className="mt-4 max-h-112 divide-y divide-gold/25 overflow-y-auto pr-1" aria-live="polite">
                            {!loading && wishes.length === 0 && (
                                <li className="py-8 text-center text-base text-muted">Belum ada ucapan. Jadilah yang pertama.</li>
                            )}
                            {wishes.map((wish) => (
                                <li key={wish.id} className="flex gap-3 py-4">
                                    <span
                                        className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/70 font-serif text-lg font-semibold text-gold"
                                        aria-hidden="true"
                                    >
                                        {wish.name.charAt(0).toUpperCase()}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-semibold">{wish.name}</p>
                                            <span className="rounded-full border border-gold/50 px-2.5 py-0.5 text-[11px] text-gold">
                                                {attendanceLabels[wish.attendance]}
                                            </span>
                                        </div>
                                        <p className="mt-1.5 text-base leading-relaxed whitespace-pre-line text-muted">{wish.message}</p>
                                        {wish.timestamp && (
                                            <p className="mt-1 text-xs text-muted/70">{timeFormatter.format(new Date(wish.timestamp))}</p>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </GoldPanel>
                </Reveal>
            </div>
        </section>
    );
}
