import type { ReactNode } from "react";

export { ArchFrame } from "@/components/ui/ArchFrame";

type OrnamentProps = {
    className?: string;
};

export function Ornament({ className }: OrnamentProps) {
    return (
        <svg
            viewBox="0 0 240 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            aria-hidden="true"
            className={className}
        >
            <path d="M0 12h88" />
            <path d="M152 12h88" />
            <path d="M88 12c4-7 12-7 14 0c-2 7-10 7-14 0z" />
            <path d="M152 12c-4-7-12-7-14 0c2 7 10 7 14 0z" />
            <path d="M120 1 131 12 120 23 109 12Z" />
            <path d="M120 6 126 12 120 18 114 12Z" fill="currentColor" fillOpacity="0.85" />
            <circle cx="104" cy="12" r="1.4" fill="currentColor" />
            <circle cx="136" cy="12" r="1.4" fill="currentColor" />
        </svg>
    );
}

export function RumahGadang({ className }: OrnamentProps) {
    return (
        <svg
            viewBox="0 0 140 72"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            <path d="M4 38C12 33 16 20 15 4C22 18 32 26 44 26C48 16 55 8 60 2C64 11 67 18 70 21C73 18 76 11 80 2C85 8 92 16 96 26C108 26 118 18 125 4C124 20 128 33 136 38" />
            <path d="M10 38C22 34 30 30 44 30C52 30 60 26 70 26C80 26 88 30 96 30C110 30 118 34 130 38" />
            <path d="M8 38h124" />
            <path d="M18 38v26h104V38" />
            <path d="M18 46h104" />
            <path d="M26 50h10v10H26zM44 50h10v10H44zM86 50h10v10H86zM104 50h10v10h-10z" />
            <path d="M31 50v10M49 50v10M91 50v10M109 50v10" />
            <path d="M62 64V50h16v14" />
            <path d="M70 50v14" />
            <path d="M12 68h116" />
            <path d="M24 64v4M116 64v4" />
        </svg>
    );
}

export function PucukRebungBorder({ flip = false, className }: { flip?: boolean; className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={`border-pucuk-rebung w-full ${flip ? "-scale-y-100" : ""} ${className ?? ""}`}
        />
    );
}

export function CornerFlourish({ className }: OrnamentProps) {
    return (
        <svg
            viewBox="0 0 28 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            aria-hidden="true"
            className={className}
        >
            <path d="M2 26V12C2 6 6 2 12 2h14" />
            <path d="M7 26V15c0-4 4-8 8-8h11" />
            <path d="M12 18c0-3 2-6 6-6" />
            <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </svg>
    );
}

type GoldPanelProps = {
    children: ReactNode;
    className?: string;
    innerClassName?: string;
};

export function GoldPanel({ children, className, innerClassName }: GoldPanelProps) {
    const corner = "absolute size-6 text-gold";
    return (
        <div className={`relative rounded-md border-2 border-gold-dark/80 bg-maroon-dark/35 p-1.5 ${className ?? ""}`}>
            <div className={`relative h-full rounded-sm border border-gold/50 px-5 py-7 sm:px-7 ${innerClassName ?? ""}`}>
                <CornerFlourish className={`${corner} top-1 left-1`} />
                <CornerFlourish className={`${corner} top-1 right-1 rotate-90`} />
                <CornerFlourish className={`${corner} right-1 bottom-1 rotate-180`} />
                <CornerFlourish className={`${corner} bottom-1 left-1 -rotate-90`} />
                <div className="relative">{children}</div>
            </div>
        </div>
    );
}
