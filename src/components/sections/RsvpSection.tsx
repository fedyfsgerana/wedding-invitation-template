"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { RsvpForm, type InvitedGuest, type PublicWish } from "@/components/sections/RsvpForm";
import { notch, NotchedPanel, OrnateTitle, ScrollFlourish } from "@/components/ui/Filigree";
import { Reveal } from "@/components/ui/Reveal";
import type { Attendance, WishStatus } from "@/types";

const attendanceLabels: Record<Attendance, string> = {
    hadir: "Hadir",
    tidak_hadir: "Tidak hadir",
    ragu: "Masih ragu",
};

const timeFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" });

export function RsvpSection({ guest }: { guest: InvitedGuest | null }) {
    const [wishes, setWishes] = useState<PublicWish[]>([]);
    const [status, setStatus] = useState<WishStatus | null>(null);
    const [loading, setLoading] = useState(true);
    const slug = guest?.slug;

    useEffect(() => {
        const controller = new AbortController();
        const url = slug ? `/api/wishes?slug=${encodeURIComponent(slug)}` : "/api/wishes";
        fetch(url, { signal: controller.signal })
            .then((response) => (response.ok ? response.json() : { wishes: [] }))
            .then((data: { wishes?: PublicWish[]; status?: WishStatus | null }) => {
                setWishes(data.wishes ?? []);
                setStatus(data.status ?? null);
            })
            .catch(() => undefined)
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, [slug]);

    const recap = [
        { label: "Hadir", value: wishes.filter((wish) => wish.attendance === "hadir").length },
        { label: "Tidak Hadir", value: wishes.filter((wish) => wish.attendance === "tidak_hadir").length },
        { label: "Masih Ragu", value: wishes.filter((wish) => wish.attendance === "ragu").length },
        { label: "Ucapan", value: wishes.length },
    ];

    return (
        <section id="ucapan" className="px-4 py-20 sm:px-6 sm:py-24">
            <OrnateTitle
                title="RSVP"
                icon={<Heart className="size-5 shrink-0 fill-current" aria-hidden="true" />}
                subtitle="Mohon konfirmasi kehadiran Anda dan berikan doa restu untuk kami."
            />
            <div className="mx-auto grid max-w-5xl items-start gap-8 md:grid-cols-2">
                <Reveal>
                    {guest ? (
                        <RsvpForm
                            guest={guest}
                            status={status}
                            onSubmitted={(wish, nextStatus) => {
                                setWishes((current) => [wish, ...current]);
                                setStatus(nextStatus);
                            }}
                        />
                    ) : (
                        <NotchedPanel contentClassName="px-6 py-8 text-center">
                            <p className="text-gold-gradient font-script text-4xl">Mohon maaf</p>
                            <p className="mt-3 text-base leading-relaxed text-muted">
                                Konfirmasi kehadiran hanya dapat dilakukan melalui link undangan pribadi yang kami kirimkan.
                            </p>
                        </NotchedPanel>
                    )}
                </Reveal>

                <Reveal delay={0.1}>
                    <NotchedPanel>
                        <div className="flex items-center justify-center gap-2">
                            <ScrollFlourish className="w-8 shrink-0 text-gold" />
                            <p className="text-center font-serif text-xl font-bold tracking-[0.15em] text-gold uppercase">
                                Wedding Wish
                            </p>
                            <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold" />
                        </div>
                        <div className="mt-5 grid grid-cols-4 gap-2">
                            {recap.map((item) => (
                                <div key={item.label} className="relative">
                                    <span className="absolute inset-0 bg-gold/55" style={{ clipPath: notch(7) }} aria-hidden="true" />
                                    <span className="absolute inset-px bg-maroon-dark" style={{ clipPath: notch(6.6) }} aria-hidden="true" />
                                    <div className="relative py-2.5 text-center">
                                        <p className="font-serif text-2xl font-semibold tabular-nums">{loading ? "–" : item.value}</p>
                                        <p className="text-[10px] font-semibold tracking-wider text-gold uppercase">{item.label}</p>
                                    </div>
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
                    </NotchedPanel>
                </Reveal>
            </div>
        </section>
    );
}