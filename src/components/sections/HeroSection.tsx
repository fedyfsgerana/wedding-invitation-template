"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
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
        <section id="beranda" className="px-6 pt-24 pb-20 sm:px-10">
            <div className="mx-auto max-w-5xl">
                <Reveal>
                    <p className="text-center text-[11px] tracking-[0.35em] text-muted uppercase">The Wedding of</p>
                    <h1 className="mt-6 text-center font-serif text-[clamp(3.5rem,14vw,9rem)] leading-[0.9] tracking-tight">
                        {first.nickname}
                        <span className="block text-muted italic">&amp; {second.nickname}</span>
                    </h1>
                </Reveal>

                <Reveal delay={0.15} className="relative mt-12 aspect-4/5 overflow-hidden rounded-sm bg-accent-soft sm:aspect-video">
                    <Image src={site.coverImage} alt="" fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover grayscale" />
                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/40 to-transparent px-4 pt-20 pb-6 text-white sm:px-8">
                        {countdown?.isOver ? (
                            <p className="text-center font-serif text-3xl">Hari bahagia telah tiba</p>
                        ) : (
                            <div
                                className="grid grid-cols-4 divide-x divide-white/20"
                                role="timer"
                                aria-label="Hitung mundur menuju hari pernikahan"
                            >
                                {units.map(([key, label]) => (
                                    <div key={key} className="text-center">
                                        <p className="font-serif text-4xl tabular-nums sm:text-6xl">
                                            {countdown ? String(countdown[key]).padStart(2, "0") : "--"}
                                        </p>
                                        <p className="mt-1 text-[10px] tracking-[0.3em] text-white/70 uppercase">{label}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </Reveal>

                <Reveal className="mt-10 flex flex-col items-center gap-6 border-t border-border pt-8 sm:flex-row sm:justify-between">
                    <p className="font-serif text-2xl sm:text-3xl">{formatDate(firstEvent.start, site.timezoneLabel)}</p>
                    <a
                        href={googleCalendarUrl(firstEvent, getCoupleTitle(couple))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-accent-foreground uppercase transition hover:opacity-85"
                    >
                        Simpan Tanggal
                        <ArrowUpRight
                            className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                        />
                    </a>
                </Reveal>
            </div>
        </section>
    );
}
