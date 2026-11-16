"use client";

import { Disc3, Moon, Sun } from "lucide-react";
import { useAudio } from "@/components/providers/AudioProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

const buttonClass =
    "flex size-11 items-center justify-center rounded-full border border-border bg-surface/90 text-highlight shadow-lg shadow-black/5 backdrop-blur-md transition hover:scale-105";

export function FloatingControls() {
    const { isPlaying, toggle } = useAudio();
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div className="fixed right-4 bottom-24 z-40 flex flex-col gap-3">
            <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
                className={buttonClass}
            >
                {isDark ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
            </button>
            <button
                type="button"
                onClick={toggle}
                aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
                aria-pressed={isPlaying}
                className={buttonClass}
            >
                <Disc3
                    className={`size-5 ${isPlaying ? "animate-[spin_4s_linear_infinite]" : "opacity-50"}`}
                    aria-hidden="true"
                />
            </button>
        </div>
    );
}
