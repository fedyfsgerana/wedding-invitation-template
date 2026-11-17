"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { weddingData } from "@/lib/weddingData";

type MusicContextValue = {
    isPlaying: boolean;
    play: () => void;
    toggle: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

const fadeInSeconds = 2.5;
const fadeOutSeconds = 0.6;

type AudioContextConstructor = typeof AudioContext;

function getAudioContextClass(): AudioContextConstructor | undefined {
    const legacy = window as unknown as { webkitAudioContext?: AudioContextConstructor };
    return window.AudioContext ?? legacy.webkitAudioContext;
}

export function AudioProvider({ children }: { children: ReactNode }) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const contextRef = useRef<AudioContext | null>(null);
    const gainRef = useRef<GainNode | null>(null);
    const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const wantsPlayRef = useRef(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const ensureGain = useCallback(() => {
        if (gainRef.current) return gainRef.current;
        const audio = audioRef.current;
        const AudioContextClass = getAudioContextClass();
        if (!audio || !AudioContextClass) return null;
        try {
            const context = new AudioContextClass();
            const source = context.createMediaElementSource(audio);
            const gain = context.createGain();
            gain.gain.value = 0;
            source.connect(gain).connect(context.destination);
            contextRef.current = context;
            gainRef.current = gain;
            return gain;
        } catch {
            return null;
        }
    }, []);

    const setLevel = useCallback((target: number, seconds: number) => {
        const gain = gainRef.current;
        const context = contextRef.current;
        if (gain && context) {
            const now = context.currentTime;
            gain.gain.cancelScheduledValues(now);
            gain.gain.setValueAtTime(gain.gain.value, now);
            if (seconds <= 0) {
                gain.gain.setValueAtTime(target, now);
            } else {
                gain.gain.linearRampToValueAtTime(target, now + seconds);
            }
            return;
        }
        if (audioRef.current) audioRef.current.volume = target;
    }, []);

    const startPlayback = useCallback(() => {
        const audio = audioRef.current;
        if (!audio) return;
        wantsPlayRef.current = true;
        clearTimeout(pauseTimerRef.current);

        const { musicStartSeconds = 0 } = weddingData.site;
        if (musicStartSeconds > 0 && audio.readyState >= 1 && audio.currentTime < musicStartSeconds) {
            audio.currentTime = musicStartSeconds;
        }

        ensureGain();
        void contextRef.current?.resume();
        if (audio.paused) setLevel(0, 0);

        audio
            .play()
            .then(() => setLevel(1, fadeInSeconds))
            .catch(() => {
                wantsPlayRef.current = false;
                setIsPlaying(false);
            });
    }, [ensureGain, setLevel]);

    const stopPlayback = useCallback(() => {
        const audio = audioRef.current;
        if (!audio) return;
        wantsPlayRef.current = false;
        setIsPlaying(false);
        setLevel(0, fadeOutSeconds);
        clearTimeout(pauseTimerRef.current);
        pauseTimerRef.current = setTimeout(() => {
            if (!wantsPlayRef.current) audio.pause();
        }, fadeOutSeconds * 1000);
    }, [setLevel]);

    useEffect(() => {
        const { music, musicStartSeconds = 0 } = weddingData.site;
        const audio = new Audio(music);
        audio.loop = false;
        audio.preload = "auto";

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => {
            if (!wantsPlayRef.current) setIsPlaying(false);
        };
        const applyStartTime = () => {
            if (musicStartSeconds > 0 && audio.currentTime < musicStartSeconds) {
                audio.currentTime = musicStartSeconds;
            }
        };
        const handleEnded = () => {
            audio.currentTime = musicStartSeconds;
            if (wantsPlayRef.current) startPlayback();
        };

        audio.addEventListener("play", handlePlay);
        audio.addEventListener("pause", handlePause);
        audio.addEventListener("ended", handleEnded);
        audio.addEventListener("loadedmetadata", applyStartTime, { once: true });
        audioRef.current = audio;

        return () => {
            clearTimeout(pauseTimerRef.current);
            wantsPlayRef.current = false;
            audio.pause();
            audio.removeEventListener("play", handlePlay);
            audio.removeEventListener("pause", handlePause);
            audio.removeEventListener("ended", handleEnded);
            audio.removeEventListener("loadedmetadata", applyStartTime);
            void contextRef.current?.close();
            contextRef.current = null;
            gainRef.current = null;
            audioRef.current = null;
        };
    }, [startPlayback]);

    const play = useCallback(() => {
        startPlayback();
    }, [startPlayback]);

    const toggle = useCallback(() => {
        if (wantsPlayRef.current) {
            stopPlayback();
        } else {
            startPlayback();
        }
    }, [startPlayback, stopPlayback]);

    return <MusicContext value={{ isPlaying, play, toggle }}>{children}</MusicContext>;
}

export function useAudio() {
    const context = useContext(MusicContext);
    if (!context) throw new Error("useAudio harus dipakai di dalam AudioProvider");
    return context;
}
