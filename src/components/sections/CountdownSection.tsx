"use client";

import { Clock } from "lucide-react";
import { notch, OrnateTitle } from "@/components/ui/Filigree";
import { Reveal } from "@/components/ui/Reveal";
import { useCountdown } from "@/hooks/useCountdown";
import { weddingData } from "@/lib/weddingData";

const units = [
    ["days", "Hari"],
    ["hours", "Jam"],
    ["minutes", "Menit"],
    ["seconds", "Detik"],
] as const;

export function CountdownSection() {
    const firstEvent = weddingData.events[0];
    const countdown = useCountdown(firstEvent.start);

    return (
        <section id="hitung-mundur" className="px-4 py-20 sm:px-6">
            <OrnateTitle title="Countdown" icon={<Clock className="size-5 shrink-0" aria-hidden="true" />} />
            <Reveal className="mx-auto max-w-xl">
                {countdown?.isOver ? (
                    <p className="text-gold-gradient text-center font-script text-5xl">Hari bahagia telah tiba</p>
                ) : (
                    <div
                        className="grid grid-cols-4 gap-3 sm:gap-5"
                        role="timer"
                        aria-label="Hitung mundur menuju hari pernikahan"
                    >
                        {units.map(([key, label]) => (
                            <div key={key} className="relative">
                                <span className="absolute inset-0 bg-gold/80" style={{ clipPath: notch(10) }} aria-hidden="true" />
                                <span className="absolute inset-px bg-maroon-dark" style={{ clipPath: notch(9.6) }} aria-hidden="true" />
                                <span className="absolute inset-1 bg-gold/35" style={{ clipPath: notch(7) }} aria-hidden="true" />
                                <span className="absolute inset-1.25 bg-maroon-dark" style={{ clipPath: notch(6.6) }} aria-hidden="true" />
                                <div className="relative py-5 text-center sm:py-6">
                                    <p className="font-serif text-4xl leading-none font-semibold tabular-nums sm:text-5xl">
                                        {countdown ? String(countdown[key]).padStart(2, "0") : "--"}
                                    </p>
                                    <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase">{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Reveal>
        </section>
    );
}
