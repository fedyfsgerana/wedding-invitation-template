"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CalendarHeart, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { PageFrame } from "@/components/layout/PageFrame";
import { GoldPlate } from "@/components/ui/Filigree";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getCoupleTitle, getOrderedCouple } from "@/lib/couple";
import { formatDate, googleCalendarUrl } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

const textShadow =
  "[text-shadow:0_1px_3px_rgba(40,4,4,0.9),0_2px_14px_rgba(40,4,4,0.8)]";

export function HeroSection() {
  const { site, couple, events } = weddingData;
  const [first, second] = getOrderedCouple(couple);
  const firstEvent = events[0];
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      ref={sectionRef}
      id="beranda"
      className="relative min-h-svh overflow-hidden bg-maroon-dark text-center"
    >
      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { y: photoY, scale: 1.15 }}
      >
        <Image
          src={site.heroImage ?? site.coverImage}
          alt={`${first.nickname} dan ${second.nickname}`}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-maroon-dark/85 via-maroon-dark/40 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-maroon-dark/95 via-maroon-dark/60 to-transparent"
        aria-hidden="true"
      />

      <PageFrame />

      <div className="relative flex min-h-svh flex-col items-center justify-between px-8 pt-[12svh] pb-32">
        <Reveal className={textShadow}>
          {site.openingGreeting && (
            <p className="font-serif text-lg text-[#f8eedb] italic">
              {site.openingGreeting}
            </p>
          )}
          <p className="mt-6 text-xs tracking-[0.4em] text-[#f3dc9a] uppercase">
            The Wedding of
          </p>
          <h1 className="mt-1 font-script text-7xl leading-tight text-[#f3dc9a] sm:text-8xl">
            {first.nickname} &amp; {second.nickname}
          </h1>
          <Ornament className="mx-auto mt-3 w-56 text-gold" />
        </Reveal>

        <Reveal>
          <div className={textShadow}>
            <p className="font-serif text-2xl font-semibold tracking-wide text-white">
              {formatDate(firstEvent.start, site.timezoneLabel)}
            </p>
            {site.heroLocation && (
              <p className="mx-auto mt-2 flex max-w-sm items-start justify-center gap-1.5 text-base text-[#f8eedb]">
                <MapPin
                  className="mt-1 size-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                {site.heroLocation}
              </p>
            )}
            {site.heroCaption && (
              <p className="mx-auto mt-4 max-w-md font-serif text-lg leading-relaxed text-[#f8eedb] italic">
                {site.heroCaption}
              </p>
            )}
          </div>
          <a
            href={googleCalendarUrl(firstEvent, getCoupleTitle(couple))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block transition hover:brightness-110"
          >
            <GoldPlate>
              <CalendarHeart className="size-4" aria-hidden="true" />
              Save The Date
            </GoldPlate>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
