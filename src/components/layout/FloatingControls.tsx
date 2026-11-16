"use client";

import { Disc3 } from "lucide-react";
import { useAudio } from "@/components/providers/AudioProvider";

export function FloatingControls() {
    const { isPlaying, toggle } = useAudio();

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
            aria-pressed={isPlaying}
            className="fixed right-4 bottom-24 z-40 flex size-11 items-center justify-center rounded-full border border-gold/70 bg-maroon-dark/90 text-gold shadow-lg shadow-black/40 backdrop-blur-md transition hover:scale-105"
        >
            <Disc3
                className={`size-5 ${isPlaying ? "animate-[spin_4s_linear_infinite]" : "opacity-50"}`}
                aria-hidden="true"
            />
        </button>
    );
}
