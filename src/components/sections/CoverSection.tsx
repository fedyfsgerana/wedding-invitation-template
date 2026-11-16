"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getOrderedCouple } from "@/lib/couple";
import { formatShortDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

type CoverSectionProps = {
    guestName: string | null;
    onOpen: () => void;
};

export function CoverSection({ guestName, onOpen }: CoverSectionProps) {
    const { site, couple, events } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const firstEvent = events[0];

    return (
        <motion.section
            aria-label="Sampul undangan"
            className="fixed inset-0 z-60 overflow-hidden bg-black text-white"
            exit={{ opacity: 0, y: "-6%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
            <Image src={site.coverImage} alt="" fill preload sizes="100vw" className="object-cover opacity-70 grayscale" />
            <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/20 to-black/85" />

            <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col justify-between px-6 py-10 sm:px-10">
                <div className="flex items-center justify-between text-[11px] tracking-[0.35em] text-white/70 uppercase">
                    <span>The Wedding of</span>
                    {firstEvent && <span className="tabular-nums">{formatShortDate(firstEvent.start, site.timezoneLabel)}</span>}
                </div>

                <h1 className="font-serif text-[clamp(3.5rem,16vw,10rem)] leading-[0.88] tracking-tight">
                    {first.nickname}
                    <span className="block text-white/60 italic">&amp; {second.nickname}</span>
                </h1>

                <div className="flex flex-col gap-6 border-t border-white/20 pt-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-[11px] tracking-[0.35em] text-white/60 uppercase">Kepada Yth.</p>
                        <p className="mt-2 font-serif text-3xl sm:text-4xl">{guestName ?? "Tamu Undangan"}</p>
                        <p className="mt-1 text-xs text-white/50">Mohon maaf apabila ada kesalahan penulisan nama dan gelar</p>
                    </div>
                    <button
                        type="button"
                        onClick={onOpen}
                        className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-xs font-semibold tracking-[0.2em] text-black uppercase transition hover:bg-white/90"
                    >
                        Buka Undangan
                        <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                </div>
            </div>
        </motion.section>
    );
}
