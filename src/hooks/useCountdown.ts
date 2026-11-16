"use client";

import { useMemo, useSyncExternalStore } from "react";

export type Countdown = {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isOver: boolean;
};

function subscribe(callback: () => void) {
    const intervalId = setInterval(callback, 1000);
    return () => clearInterval(intervalId);
}

function getSnapshot() {
    return Math.floor(Date.now() / 1000);
}

function getServerSnapshot() {
    return null;
}

export function useCountdown(target: string): Countdown | null {
    const nowSeconds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    return useMemo(() => {
        if (nowSeconds === null) return null;
        const targetSeconds = Math.floor(new Date(target).getTime() / 1000);
        const remaining = Math.max(0, targetSeconds - nowSeconds);
        return {
            days: Math.floor(remaining / 86400),
            hours: Math.floor((remaining % 86400) / 3600),
            minutes: Math.floor((remaining % 3600) / 60),
            seconds: remaining % 60,
            isOver: remaining === 0,
        };
    }, [nowSeconds, target]);
}
