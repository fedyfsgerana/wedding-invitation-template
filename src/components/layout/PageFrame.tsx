"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { FiligreeCorners, SideVine } from "@/components/ui/Filigree";

const subscribe = () => () => { };
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function PageFrame() {
    const isClient = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
    if (!isClient) return null;

    return createPortal(
        <div className="pointer-events-none fixed inset-1.5 z-30 sm:inset-3" aria-hidden="true">
            <span className="absolute inset-0 border border-gold/50" />
            <span className="absolute inset-1.5 border border-gold/25" />
            <FiligreeCorners className="size-14 drop-shadow-[0_1px_3px_rgba(40,4,4,0.6)] sm:size-20 lg:size-24" />
            <SideVine className="absolute top-1/2 left-2 hidden h-[42vh] w-9 -translate-y-1/2 text-gold/60 md:block" />
            <SideVine className="absolute top-1/2 right-2 hidden h-[42vh] w-9 -translate-y-1/2 -scale-x-100 text-gold/60 md:block" />
        </div>,
        document.body,
    );
}
