"use client";

import { Clock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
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
            <SectionTitle title="Countdown" icon={<Clock className="size-5" aria-hidden="true" />} />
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
                            <div key={key} className="rounded-sm border border-gold/80 bg-maroon-dark/40 p-1">
                                <div className="rounded-sm border border-gold/30 py-4 text-center sm:py-5">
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
