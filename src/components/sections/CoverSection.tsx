"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MailOpen } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

type CoverSectionProps = {
    guestName: string | null;
    onOpen: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

const textShadow = "[text-shadow:0_1px_3px_rgba(40,4,4,0.9),0_2px_14px_rgba(40,4,4,0.8)]";

export function CoverSection({ guestName, onOpen }: CoverSectionProps) {
    const { site, couple } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const reduceMotion = useReducedMotion();
    const displayName = guestName?.trim() || "Tamu Undangan";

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
                initial: { opacity: 0, y: 24 },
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
                initial={reduceMotion ? false : { scale: 1.1 }}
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
                className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-maroon-dark/80 to-transparent"
                aria-hidden="true"
            />
            <div
                className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-maroon-dark/95 via-maroon-dark/60 to-transparent"
                aria-hidden="true"
            />

            <div className="relative flex h-full flex-col items-center justify-between px-6 pt-[16svh] pb-[7svh]">
                <motion.div {...rise(0.3)}>
                    <p className={`text-sm font-semibold tracking-[0.4em] text-[#f8eedb] uppercase ${textShadow}`}>
                        The Wedding of
                    </p>
                    <h1 className={`mt-3 font-script text-[#f3dc9a] ${textShadow}`}>
                        <span className="block text-7xl leading-[0.95] sm:text-8xl">{first.nickname}</span>
                        <span className="block text-4xl leading-none sm:text-5xl">&amp;</span>
                        <span className="block text-7xl leading-[0.95] sm:text-8xl">{second.nickname}</span>
                    </h1>
                </motion.div>

                <motion.div className={`w-full max-w-sm ${textShadow}`} {...rise(0.7)}>
                    <p className="text-sm text-[#f8eedb]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                    <p className="mt-1 line-clamp-2 font-serif text-2xl leading-snug font-bold text-white">{displayName}</p>
                    <p className="mt-1 text-xs text-[#f8eedb]/90">*Mohon maaf apabila ada kesalahan penulisan nama/gelar</p>
                    <button
                        type="button"
                        onClick={handleOpen}
                        className="bg-gold-gradient mt-6 inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold tracking-[0.15em] text-maroon-dark uppercase shadow-[0_6px_20px_rgba(0,0,0,0.4)] transition text-shadow-none hover:brightness-110"
                    >
                        <MailOpen className="size-4" aria-hidden="true" />
                        {site.coverButtonLabel}
                    </button>
                </motion.div>
            </div>
        </motion.section>
    );
}
