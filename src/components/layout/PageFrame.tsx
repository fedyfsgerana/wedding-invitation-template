"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { FiligreeCorners, SideVine } from "@/components/ui/Filigree";

const subscribe = () => () => { };
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const frameStyles = `
html, body {
  overscroll-behavior: none;
}
body {
  position: relative;
}
`;

const vinePositions = ["top-[12%]", "top-[42%]", "top-[72%]"];

export function PageFrame() {
  const isClient = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  if (!isClient) return null;

  return createPortal(
    <>
      <style>{frameStyles}</style>
      <div className="pointer-events-none absolute inset-1.5 z-30 sm:inset-3" aria-hidden="true">
        <span className="absolute inset-0 border border-gold/50" />
        <span className="absolute inset-1.5 border border-gold/25" />
        <FiligreeCorners className="size-14 drop-shadow-[0_1px_3px_rgba(40,4,4,0.6)] sm:size-20 lg:size-24" />
        {vinePositions.map((position) => (
          <div key={position} className={`absolute inset-x-0 hidden h-72 md:block ${position}`}>
            <SideVine className="absolute top-0 left-2 h-full w-9 text-gold/60" />
            <SideVine className="absolute top-0 right-2 h-full w-9 -scale-x-100 text-gold/60" />
          </div>
        ))}
      </div>
    </>,
    document.body,
  );
}
