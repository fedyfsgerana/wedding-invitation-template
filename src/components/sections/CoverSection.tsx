"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart, MailOpen } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { Ornament, PucukRebungBorder } from "@/components/ui/Ornament";
import { getOrderedCouple } from "@/lib/couple";
import { formatDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

type CoverSectionProps = {
    guestName: string;
    onOpen: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

const corners = [
    "-top-1.5 -left-1.5",
    "-top-1.5 -right-1.5",
    "-bottom-1.5 -left-1.5",
    "-bottom-1.5 -right-1.5",
];

const nameShadow =
    "[text-shadow:0_2px_4px_rgba(40,4,4,0.9),0_4px_18px_rgba(40,4,4,0.85),0_0_2px_rgba(40,4,4,0.9)]";

export function CoverSection({ guestName, onOpen }: CoverSectionProps) {
    const { site, couple, events } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const html = document.documentElement;
        const body = document.body;
        const previousHtmlOverflow = html.style.overflow;
        const previousBodyOverflow = body.style.overflow;
        const previousRestoration = window.history.scrollRestoration;

        window.history.scrollRestoration = "manual";
        window.scrollTo(0, 0);
        html.style.overflow = "hidden";
        body.style.overflow = "hidden";

        return () => {
            html.style.overflow = previousHtmlOverflow;
            body.style.overflow = previousBodyOverflow;
            window.history.scrollRestoration = previousRestoration;
        };
    }, []);

    const handleOpen = () => {
        window.scrollTo(0, 0);
        onOpen();
    };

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
            className="fixed inset-0 z-60 touch-none overflow-hidden overscroll-none bg-maroon-dark text-center"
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
                className="absolute inset-x-0 top-0 h-[60%] bg-linear-to-b from-maroon-dark/95 via-maroon-dark/70 via-50% to-transparent"
                aria-hidden="true"
            />
            <div
                className="absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-maroon-dark via-maroon-dark/70 via-40% to-transparent"
                aria-hidden="true"
            />

            <div className="absolute inset-x-0 top-0">
                <PucukRebungBorder />
            </div>

            <div className="relative flex h-full flex-col items-center justify-between px-6 pt-[10svh] pb-[6svh]">
                <motion.div {...rise(0.3)}>
                    <p className="text-xs font-semibold tracking-[0.45em] text-gold uppercase [text-shadow:0_1px_6px_rgba(40,4,4,0.9)]">
                        The Wedding of
                    </p>
                    <h1 className={`mt-3 font-script text-[#f3dc9a] ${nameShadow}`}>
                        <span className="block text-7xl leading-[0.95] sm:text-8xl">{first.nickname}</span>
                        <span className="block text-4xl leading-none sm:text-5xl">&amp;</span>
                        <span className="block text-7xl leading-[0.95] sm:text-8xl">{second.nickname}</span>
                    </h1>
                    <Ornament className="mx-auto mt-4 w-44 text-gold drop-shadow-[0_1px_4px_rgba(40,4,4,0.9)]" />
                    {events[0] && (
                        <p className="mt-3 font-serif text-base font-semibold tracking-wide [text-shadow:0_1px_8px_rgba(40,4,4,0.95)]">
                            {formatDate(events[0].start, site.timezoneLabel)}
                        </p>
                    )}
                </motion.div>

                <motion.div className="relative w-full max-w-xs" {...rise(0.7)}>
                    <div className="relative border border-gold/70 bg-maroon-dark/60 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
                        {corners.map((position) => (
                            <span
                                key={position}
                                className={`absolute size-3 rotate-45 border border-gold bg-maroon-dark ${position}`}
                                aria-hidden="true"
                            />
                        ))}
                        <div className="border border-gold/35 px-5 pt-4 pb-5">
                            <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase">
                                <Heart className="size-3 fill-current" aria-hidden="true" />
                                Kepada Yth.
                                <Heart className="size-3 fill-current" aria-hidden="true" />
                            </p>
                            <p className="mt-1 text-xs text-muted">Bapak/Ibu/Saudara/i</p>
                            <p className="mt-2 line-clamp-2 font-serif text-xl leading-snug font-semibold">{guestName}</p>
                            <Ornament className="mx-auto mt-2.5 w-32 text-gold" />
                            <p className="mt-2 text-[10px] leading-snug text-muted italic">
                                *Mohon maaf apabila ada kesalahan penulisan nama/gelar
                            </p>
                            <button
                                type="button"
                                onClick={handleOpen}
                                className="bg-gold-gradient mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.2em] text-maroon-dark uppercase shadow-lg transition hover:brightness-110"
                            >
                                <MailOpen className="size-4" aria-hidden="true" />
                                {site.coverButtonLabel}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.section>
    );
}
