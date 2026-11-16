"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CalendarHeart, MapPin } from "lucide-react";
import { useRef } from "react";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Ornament, PucukRebungBorder, RumahGadang } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getCoupleTitle, getOrderedCouple } from "@/lib/couple";
import { formatDate, googleCalendarUrl } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

export function HeroSection() {
    const { site, couple, events } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const firstEvent = events[0];
    const sectionRef = useRef<HTMLElement>(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
    const photoY = useTransform(scrollYProgress, [0, 1], [60, -60]);

    return (
        <section ref={sectionRef} id="beranda" className="relative overflow-hidden text-center">
            <PucukRebungBorder />

            <div className="px-6 pt-14 pb-20">
                <Reveal>
                    {site.openingGreeting && <p className="font-serif text-lg text-muted italic">{site.openingGreeting}</p>}
                    <RumahGadang className="mx-auto mt-6 w-28 text-gold" />
                    <p className="mt-4 text-xs tracking-[0.4em] text-gold uppercase">The Wedding of</p>
                    <h1 className="text-gold-gradient mt-1 font-script text-7xl leading-tight sm:text-8xl">
                        {first.nickname} &amp; {second.nickname}
                    </h1>
                    <Ornament className="mx-auto mt-3 w-56 text-gold" />
                </Reveal>

                <motion.div className="mx-auto mt-10 w-64 sm:w-80" style={reduceMotion ? undefined : { y: photoY }}>
                    <ArchFrame
                        src={site.heroImage ?? site.coverImage}
                        alt={`${first.nickname} dan ${second.nickname}`}
                        sizes="20rem"
                        flourish
                        aspectClassName="aspect-4/5"
                    />
                </motion.div>

                <Reveal className="mt-10">
                    <p className="font-serif text-2xl font-semibold tracking-wide">{formatDate(firstEvent.start, site.timezoneLabel)}</p>
                    {site.heroLocation && (
                        <p className="mx-auto mt-2 flex max-w-sm items-start justify-center gap-1.5 text-base text-muted">
                            <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                            {site.heroLocation}
                        </p>
                    )}
                    <Ornament className="mx-auto mt-6 w-48 text-gold" />
                    {site.heroCaption && (
                        <p className="mx-auto mt-6 max-w-md font-serif text-lg leading-relaxed italic">{site.heroCaption}</p>
                    )}
                    <a
                        href={googleCalendarUrl(firstEvent, getCoupleTitle(couple))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold px-6 py-2.5 text-sm font-semibold tracking-[0.15em] text-gold uppercase transition hover:bg-gold hover:text-maroon-dark"
                    >
                        <CalendarHeart className="size-4" aria-hidden="true" />
                        Save The Date
                    </a>
                </Reveal>
            </div>
        </section>
    );
}
