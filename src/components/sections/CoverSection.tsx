"use client";

import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import Image from "next/image";
import { getCoupleTitle } from "@/lib/couple";
import { formatShortDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

type CoverSectionProps = {
    guestName: string | null;
    onOpen: () => void;
};

export function CoverSection({ guestName, onOpen }: CoverSectionProps) {
    const { site, couple, events } = weddingData;
    const firstEvent = events[0];

    return (
        <motion.section
            aria-label="Sampul undangan"
            className="fixed inset-0 z-60 flex items-center justify-center overflow-hidden bg-background"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
            <Image src={site.coverImage} alt="" fill preload sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/40 to-black/75" />
            <div className="relative z-10 flex h-full w-full max-w-md flex-col items-center justify-between px-6 py-16 text-center text-white">
                <div>
                    <p className="text-xs tracking-[0.3em] uppercase">The Wedding of</p>
                    <h1 className="mt-3 font-script text-5xl sm:text-6xl">{getCoupleTitle(couple)}</h1>
                    {firstEvent && (
                        <p className="mt-3 font-serif text-lg tracking-widest">
                            {formatShortDate(firstEvent.start, site.timezoneLabel)}
                        </p>
                    )}
                </div>
                <div className="w-full">
                    <p className="text-sm text-white/80">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                    <p className="mt-2 font-serif text-2xl font-semibold">{guestName ?? "Tamu Undangan"}</p>
                    <p className="mt-1 text-xs text-white/70">Mohon maaf apabila ada kesalahan penulisan nama dan gelar</p>
                    <button
                        type="button"
                        onClick={onOpen}
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg transition hover:scale-105"
                    >
                        <MailOpen className="size-4" aria-hidden="true" />
                        Buka Undangan
                    </button>
                </div>
            </div>
        </motion.section>
    );
}
