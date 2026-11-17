"use client";

import { Pause, Play } from "lucide-react";
import { useAudio } from "@/components/providers/AudioProvider";

export function FloatingControls() {
    const { isPlaying, toggle } = useAudio();

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
            aria-pressed={isPlaying}
            title={isPlaying ? "Jeda musik" : "Putar musik"}
            className="fixed right-3 bottom-20 z-40 flex size-10 items-center justify-center rounded-full border border-gold/60 bg-maroon-dark/90 text-gold shadow-lg shadow-black/40 backdrop-blur-md transition hover:scale-105 hover:border-gold sm:right-6"
        >
            {isPlaying && (
                <span
                    className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-gold/60 [animation-duration:2s]"
                    aria-hidden="true"
                />
            )}
            {isPlaying ? (
                <Pause className="relative size-4 fill-current" aria-hidden="true" />
            ) : (
                <Play className="relative ml-0.5 size-4 fill-current" aria-hidden="true" />
            )}
        </button>
    );
}
