"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { weddingData } from "@/lib/weddingData";

type MusicContextValue = {
    isPlaying: boolean;
    play: () => void;
    toggle: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        const audio = new Audio(weddingData.site.music);
        audio.loop = true;
        audio.preload = "auto";
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);
        audio.addEventListener("play", handlePlay);
        audio.addEventListener("pause", handlePause);
        audioRef.current = audio;
        return () => {
            audio.pause();
            audio.removeEventListener("play", handlePlay);
            audio.removeEventListener("pause", handlePause);
            audioRef.current = null;
        };
    }, []);

    const play = useCallback(() => {
        audioRef.current?.play().catch(() => setIsPlaying(false));
    }, []);

    const toggle = useCallback(() => {
        const audio = audioRef.current;
        if (!audio) return;
        if (audio.paused) {
            audio.play().catch(() => setIsPlaying(false));
        } else {
            audio.pause();
        }
    }, []);

    return <MusicContext value={{ isPlaying, play, toggle }}>{children}</MusicContext>;
}

export function useAudio() {
    const context = useContext(MusicContext);
    if (!context) throw new Error("useAudio harus dipakai di dalam AudioProvider");
    return context;
}
