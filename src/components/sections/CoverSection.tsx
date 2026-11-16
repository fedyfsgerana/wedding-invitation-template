"use client";

import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Ornament, PucukRebungBorder, RumahGadang } from "@/components/ui/Ornament";
import { getOrderedCouple } from "@/lib/couple";
import { formatDate } from "@/lib/format";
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
            className="bg-songket fixed inset-0 z-60 flex flex-col overflow-y-auto text-foreground"
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
        >
            <PucukRebungBorder className="shrink-0" />

            <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-8 py-8 text-center">
                <RumahGadang className="w-24 text-gold" />
                <p className="mt-3 text-xs tracking-[0.4em] text-gold uppercase">The Wedding of</p>
                <h1 className="text-gold-gradient mt-1 font-script text-6xl leading-tight sm:text-7xl">
                    {first.nickname} &amp; {second.nickname}
                </h1>
                <p className="mt-1 text-sm font-semibold tracking-[0.5em] text-muted uppercase">Menikah</p>
                <Ornament className="mt-3 w-52 text-gold" />

                <ArchFrame
                    src={site.coverImage}
                    alt=""
                    sizes="16rem"
                    preload
                    flourish
                    aspectClassName="aspect-4/5"
                    className="mt-6 w-52 sm:w-60"
                />

                {firstEvent && (
                    <p className="mt-5 font-serif text-xl font-semibold">{formatDate(firstEvent.start, site.timezoneLabel)}</p>
                )}

                <div className="mt-5 w-full max-w-xs">
                    <p className="text-base text-muted italic">{site.coverGreeting}</p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-gold">{guestName ?? "Tamu Undangan"}</p>
                </div>

                <button
                    type="button"
                    onClick={onOpen}
                    className="bg-gold-gradient mt-6 inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-bold tracking-[0.18em] text-maroon-dark uppercase shadow-lg shadow-black/40 transition hover:brightness-110"
                >
                    <MailOpen className="size-4" aria-hidden="true" />
                    {site.coverButtonLabel}
                </button>
                <p className="mt-3 text-xs text-muted">Mohon maaf bila ada kesalahan penulisan nama dan gelar</p>
            </div>

            <PucukRebungBorder flip className="shrink-0" />
        </motion.section>
    );
}
