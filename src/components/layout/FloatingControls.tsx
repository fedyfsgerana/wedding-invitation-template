"use client";

import { Moon, Pause, Play, Sun } from "lucide-react";
import { useAudio } from "@/components/providers/AudioProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

const buttonClass =
    "flex size-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition hover:bg-foreground hover:text-background";

export function FloatingControls() {
    const { isPlaying, toggle } = useAudio();
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div className="fixed top-4 right-4 z-40 flex gap-2">
            <button
                type="button"
                onClick={toggle}
                aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
                aria-pressed={isPlaying}
                className={buttonClass}
            >
                {isPlaying ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            </button>
            <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
                className={buttonClass}
            >
                {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
            </button>
        </div>
    );
}
