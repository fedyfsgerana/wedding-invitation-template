"use client";

import { CalendarHeart, MapPin } from "lucide-react";
import Image from "next/image";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { useCountdown } from "@/hooks/useCountdown";
import { getCoupleTitle, getOrderedCouple } from "@/lib/couple";
import { formatDate, googleCalendarUrl } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

const units = [
    ["days", "Hari"],
    ["hours", "Jam"],
    ["minutes", "Menit"],
    ["seconds", "Detik"],
] as const;

export function HeroSection() {
    const { site, couple, events } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const firstEvent = events[0];
    const countdown = useCountdown(firstEvent.start);

    return (
        <section id="beranda" className="relative min-h-svh overflow-hidden">
            <Image src={site.heroImage ?? site.coverImage} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-b from-black/15 via-transparent to-background" />
            <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-b from-transparent via-background/75 to-background" />

            <div className="relative z-10 flex min-h-svh flex-col items-center justify-end px-6 pb-16 text-center">
                <Reveal>
                    <p className="text-[11px] tracking-[0.4em] text-muted uppercase">The Wedding of</p>
                    <h1 className="mt-3 font-script text-7xl leading-none text-accent sm:text-8xl">
                        {first.nickname} <span className="text-highlight">&amp;</span> {second.nickname}
                    </h1>
                    <Ornament className="mx-auto mt-4 w-44 text-ornament" />
                    <p className="mt-4 font-serif text-lg tracking-[0.18em] uppercase lining-nums sm:text-xl">
                        {formatDate(firstEvent.start, site.timezoneLabel)}
                    </p>
                    {site.heroLocation && (
                        <p className="mx-auto mt-2 flex max-w-sm items-start justify-center gap-1.5 text-sm text-muted">
                            <MapPin className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden="true" />
                            {site.heroLocation}
                        </p>
                    )}
                </Reveal>

                {site.heroCaption && (
                    <Reveal delay={0.1}>
                        <p className="mx-auto mt-6 max-w-md font-serif text-lg leading-relaxed italic">{site.heroCaption}</p>
                    </Reveal>
                )}

                <Reveal delay={0.15} className="mt-8 w-full max-w-sm">
                    {countdown?.isOver ? (
                        <p className="font-script text-4xl text-highlight">Hari bahagia telah tiba</p>
                    ) : (
                        <div className="grid grid-cols-4 gap-3" role="timer" aria-label="Hitung mundur menuju hari pernikahan">
                            {units.map(([key, label]) => (
                                <div key={key} className="rounded-2xl border border-border bg-surface/80 py-3 backdrop-blur-sm">
                                    <p className="font-serif text-3xl font-medium lining-nums tabular-nums">
                                        {countdown ? String(countdown[key]).padStart(2, "0") : "--"}
                                    </p>
                                    <p className="mt-0.5 text-[10px] tracking-[0.2em] text-muted uppercase">{label}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    <a
                        href={googleCalendarUrl(firstEvent, getCoupleTitle(couple))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent px-6 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase transition hover:bg-accent hover:text-accent-foreground"
                    >
                        <CalendarHeart className="size-4" aria-hidden="true" />
                        Simpan Tanggal
                    </a>
                </Reveal>
            </div>
        </section>
    );
}
