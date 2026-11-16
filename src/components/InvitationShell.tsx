"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { FloatingControls } from "@/components/layout/FloatingControls";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { useAudio } from "@/components/providers/AudioProvider";
import { AgendaSection } from "@/components/sections/AgendaSection";
import { ClosingSection } from "@/components/sections/ClosingSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { CoupleSection } from "@/components/sections/CoupleSection";
import { CoverSection } from "@/components/sections/CoverSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { GiftSection } from "@/components/sections/GiftSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LoveStorySection } from "@/components/sections/LoveStorySection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import type { InvitedGuest } from "@/components/sections/RsvpForm";
import { RsvpSection } from "@/components/sections/RsvpSection";

export function InvitationShell({ guest }: { guest: InvitedGuest | null }) {
    const [opened, setOpened] = useState(false);
    const { play } = useAudio();

    useEffect(() => {
        if (opened) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [opened]);

    function handleOpen() {
        window.scrollTo({ top: 0 });
        setOpened(true);
        play();
    }

    return (
        <>
            <AnimatePresence>
                {!opened && <CoverSection key="cover" guestName={guest?.name ?? null} onOpen={handleOpen} />}
            </AnimatePresence>

            <main className="overflow-x-hidden">
                <HeroSection />
                <QuoteSection />
                <CoupleSection />
                <EventsSection />
                <AgendaSection />
                <CountdownSection />
                <GallerySection />
                <LoveStorySection />
                <RsvpSection guest={guest} />
                <GiftSection />
                <ClosingSection />
            </main>

            {opened && (
                <>
                    <ScrollProgress />
                    <FloatingControls />
                    <BackToTop />
                    <Navbar />
                </>
            )}
        </>
    );
}
