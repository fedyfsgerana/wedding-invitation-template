"use client";

import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { ArchFrame, Ornament } from "@/components/ui/Ornament";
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
            className="fixed inset-0 z-60 overflow-y-auto bg-sand text-foreground"
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
        >
            <div className="pointer-events-none fixed inset-3 border border-ornament/50 sm:inset-5" aria-hidden="true" />
            <div className="pointer-events-none fixed inset-4.5 border border-ornament/30 sm:inset-6.5" aria-hidden="true" />

            <div className="relative mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-10 py-16 text-center">
                <p className="text-[11px] tracking-[0.4em] text-muted uppercase">The Wedding of</p>

                <ArchFrame src={site.coverImage} alt="" sizes="13rem" preload className="mt-6 w-40 sm:w-52" />

                <h1 className="mt-6 font-script text-6xl leading-tight text-accent sm:text-7xl">
                    {first.nickname} <span className="text-highlight">&amp;</span> {second.nickname}
                </h1>
                <Ornament className="mt-2 w-40 text-ornament" />
                {firstEvent && (
                    <p className="mt-3 font-serif text-lg tracking-[0.25em] text-highlight tabular-nums">
                        {formatShortDate(firstEvent.start, site.timezoneLabel)}
                    </p>
                )}

                <div className="mt-8 w-full border-y border-border py-5">
                    <p className="text-xs text-muted">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                    <p className="mt-2 font-serif text-2xl font-medium">{guestName ?? "Tamu Undangan"}</p>
                    <p className="mt-1 text-[11px] text-muted">di tempat</p>
                </div>

                <button
                    type="button"
                    onClick={onOpen}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-[11px] font-medium tracking-[0.2em] text-accent-foreground uppercase shadow-lg shadow-black/10 transition hover:opacity-90"
                >
                    <MailOpen className="size-4" aria-hidden="true" />
                    Buka Undangan
                </button>
                <p className="mt-4 text-[11px] text-muted">Mohon maaf bila ada kesalahan penulisan nama dan gelar</p>
            </div>
        </motion.section>
    );
}
