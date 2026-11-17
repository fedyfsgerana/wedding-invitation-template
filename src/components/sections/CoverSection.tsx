"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MailOpen } from "lucide-react";
import Image from "next/image";
import { PucukRebungBorder } from "@/components/ui/Ornament";
import { getOrderedCouple } from "@/lib/couple";
import { formatDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

type CoverSectionProps = {
    guestName: string;
    onOpen: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function CoverSection({ guestName, onOpen }: CoverSectionProps) {
    const { site, couple, events } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const reduceMotion = useReducedMotion();

    const rise = (delay: number) =>
        reduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.9, ease, delay },
            };

    return (
        <motion.section
            className="fixed inset-0 z-60 overflow-hidden bg-maroon-dark text-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease }}
        >
            <motion.div
                className="absolute inset-0"
                initial={reduceMotion ? false : { scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 6, ease: "easeOut" }}
            >
                <Image
                    src={site.coverImage}
                    alt={`${first.nickname} dan ${second.nickname}`}
                    fill
                    preload
                    sizes="100vw"
                    className="object-cover"
                />
            </motion.div>

            <div
                className="absolute inset-0 bg-linear-to-b from-maroon-dark/90 via-maroon-dark/10 to-maroon-dark/95"
                aria-hidden="true"
            />

            <div className="absolute inset-x-0 top-0">
                <PucukRebungBorder />
            </div>

            <div className="relative flex h-full flex-col items-center justify-between px-6 pt-20 pb-10">
                <motion.div {...rise(0.3)}>
                    <p className="text-xs tracking-[0.45em] text-gold uppercase drop-shadow">The Wedding of</p>
                    <h1 className="text-gold-gradient mt-2 font-script leading-none drop-shadow-lg">
                        <span className="block text-7xl sm:text-8xl">{first.nickname}</span>
                        <span className="block py-1 text-5xl sm:text-6xl">&amp;</span>
                        <span className="block text-7xl sm:text-8xl">{second.nickname}</span>
                    </h1>
                    {events[0] && (
                        <p className="mt-5 font-serif text-lg tracking-wide drop-shadow">
                            {formatDate(events[0].start, site.timezoneLabel)}
                        </p>
                    )}
                </motion.div>

                <motion.div
                    className="w-full max-w-sm rounded-2xl border border-gold/50 bg-maroon-dark/60 px-6 py-5 shadow-2xl backdrop-blur-md"
                    {...rise(0.7)}
                >
                    <p className="text-sm text-muted">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-gold">{guestName}</p>
                    <p className="mt-1 text-xs text-muted italic">*Mohon maaf apabila ada kesalahan penulisan nama/gelar</p>
                    <button
                        type="button"
                        onClick={onOpen}
                        className="bg-gold-gradient mt-5 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-[0.15em] text-maroon-dark uppercase shadow-lg transition hover:brightness-110"
                    >
                        <MailOpen className="size-4" aria-hidden="true" />
                        {site.coverButtonLabel}
                    </button>
                </motion.div>
            </div>
        </motion.section>
    );
}
