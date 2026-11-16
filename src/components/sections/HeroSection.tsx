"use client";

import { CalendarPlus, ChevronDown } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { useCountdown } from "@/hooks/useCountdown";
import { getCoupleTitle } from "@/lib/couple";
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
    const firstEvent = events[0];
    const coupleTitle = getCoupleTitle(couple);
    const countdown = useCountdown(firstEvent.start);

    return (
        <section
            id="beranda"
            className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 py-24 text-center text-white"
        >
            <Image src={site.coverImage} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/30 to-black/70" />
            <div className="relative z-10 w-full max-w-lg">
                <Reveal>
                    <p className="text-xs tracking-[0.3em] uppercase">The Wedding of</p>
                    <h1 className="mt-3 font-script text-6xl sm:text-7xl">{coupleTitle}</h1>
                    <p className="mt-4 font-serif text-xl tracking-wide">{formatDate(firstEvent.start, site.timezoneLabel)}</p>
                </Reveal>
                <Reveal delay={0.2}>
                    {countdown?.isOver ? (
                        <p className="mt-10 font-serif text-2xl">Hari bahagia telah tiba</p>
                    ) : (
                        <div className="mt-10 grid grid-cols-4 gap-3" role="timer" aria-label="Hitung mundur menuju hari pernikahan">
                            {units.map(([key, label]) => (
                                <div key={key} className="rounded-2xl border border-white/30 bg-white/10 py-3 backdrop-blur-sm">
                                    <p className="font-serif text-3xl font-semibold tabular-nums">
                                        {countdown ? String(countdown[key]).padStart(2, "0") : "--"}
                                    </p>
                                    <p className="mt-1 text-[11px] tracking-widest text-white/80 uppercase">{label}</p>
                                </div>
                            ))}
                        </div>
                    )}
                    <a
                        href={googleCalendarUrl(firstEvent, coupleTitle)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-2.5 text-sm font-medium transition hover:bg-white/10"
                    >
                        <CalendarPlus className="size-4" aria-hidden="true" />
                        Simpan Tanggal
                    </a>
                </Reveal>
            </div>
            <a
                href="#kutipan"
                aria-label="Gulir ke bawah"
                className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/80"
            >
                <ChevronDown className="size-6" aria-hidden="true" />
            </a>
        </section>
    );
}
