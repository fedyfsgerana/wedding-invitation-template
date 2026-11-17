import type { CSSProperties, ReactNode } from "react";

export function notch(size: number) {
    return `polygon(${size}px 0, calc(100% - ${size}px) 0, 100% ${size}px, 100% calc(100% - ${size}px), calc(100% - ${size}px) 100%, ${size}px 100%, 0 calc(100% - ${size}px), 0 ${size}px)`;
}

const leafPath = "M0 0C4 -6 12 -6 16 0C12 6 4 6 0 0Z";

function Leaf({ x, y, rotate, scale = 1 }: { x: number; y: number; rotate: number; scale?: number }) {
    return <path d={leafPath} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} />;
}

function Flower({ x, y, size = 3 }: { x: number; y: number; size?: number }) {
    const petals = [0, 72, 144, 216, 288];
    return (
        <g transform={`translate(${x} ${y})`}>
            {petals.map((angle) => (
                <ellipse key={angle} cx="0" cy={-size} rx={size * 0.55} ry={size} transform={`rotate(${angle})`} />
            ))}
            <circle r={size * 0.55} fill="#4a0a0a" />
        </g>
    );
}

export function CornerFiligree({ className, style }: { className?: string; style?: CSSProperties }) {
    return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className} style={style}>
            <g stroke="currentColor" strokeLinecap="round">
                <path d="M4 116V22Q4 4 22 4H116" strokeWidth="1.4" />
                <path d="M10 116V26Q10 10 26 10H116" strokeWidth="0.8" />
                <path d="M16 16C36 20 46 32 42 46C39 56 27 56 25 48C23 41 31 37 35 42" strokeWidth="1.3" />
                <path d="M30 16C54 12 72 20 80 32C86 42 78 50 71 46C65 42 69 35 74 38" strokeWidth="1.2" />
                <path d="M16 30C12 54 20 72 32 80C42 86 50 78 46 71C42 65 35 69 38 74" strokeWidth="1.2" />
                <path d="M80 32C92 30 102 24 110 16" strokeWidth="0.9" />
                <path d="M32 80C30 92 24 102 16 110" strokeWidth="0.9" />
            </g>
            <g fill="currentColor">
                <Leaf x={46} y={22} rotate={-18} />
                <Leaf x={62} y={26} rotate={12} scale={0.85} />
                <Leaf x={22} y={46} rotate={108} />
                <Leaf x={26} y={62} rotate={78} scale={0.85} />
                <Leaf x={88} y={22} rotate={-30} scale={0.7} />
                <Leaf x={22} y={88} rotate={120} scale={0.7} />
                <Flower x={54} y={54} size={4.2} />
                <Flower x={16} y={16} size={3} />
                <circle cx="110" cy="16" r="1.8" />
                <circle cx="16" cy="110" r="1.8" />
            </g>
        </svg>
    );
}

const cornerPositions = [
    { position: "top-0 left-0", transform: "" },
    { position: "top-0 right-0", transform: "-scale-x-100" },
    { position: "bottom-0 left-0", transform: "-scale-y-100" },
    { position: "bottom-0 right-0", transform: "rotate-180" },
];

export function FiligreeCorners({ className = "size-16" }: { className?: string }) {
    return (
        <>
            {cornerPositions.map(({ position, transform }) => (
                <CornerFiligree
                    key={position}
                    className={`pointer-events-none absolute text-gold ${position} ${transform} ${className}`}
                />
            ))}
        </>
    );
}

const vineLeaves = [
    { x: 24, y: 18, rotate: -40 },
    { x: 14, y: 34, rotate: 200 },
    { x: 26, y: 62, rotate: -30 },
    { x: 12, y: 88, rotate: 210 },
    { x: 25, y: 120, rotate: -35 },
    { x: 13, y: 138, rotate: 205 },
    { x: 26, y: 164, rotate: -30 },
    { x: 12, y: 186, rotate: 210 },
];

export function SideVine({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 40 200" fill="none" aria-hidden="true" className={className}>
            <path
                d="M20 0C34 25 6 50 20 75C34 100 6 125 20 150C34 175 6 190 20 200"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
            />
            <g fill="currentColor">
                {vineLeaves.map((leaf) => (
                    <Leaf key={`${leaf.x}-${leaf.y}`} x={leaf.x} y={leaf.y} rotate={leaf.rotate} scale={0.8} />
                ))}
                <Flower x={20} y={45} size={3.6} />
                <Flower x={20} y={105} size={4.4} />
                <Flower x={20} y={160} size={3.6} />
            </g>
        </svg>
    );
}

export function ScrollFlourish({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 60 16" fill="none" aria-hidden="true" className={className}>
            <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
                <path d="M4 8H34C40 8 42 2 47 3C52 4 52 10 48 11C45 12 44 9 46 8" />
                <path d="M22 8C26 4 30 4 33 6" />
                <path d="M22 8C26 12 30 12 33 10" />
            </g>
            <g fill="currentColor">
                <circle cx="56" cy="8" r="1.8" />
                <path d="M4 5L7 8L4 11L1 8Z" />
            </g>
        </svg>
    );
}

export function UnderSwirl({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 120 16" fill="none" aria-hidden="true" className={className}>
            <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                <path d="M8 8H46C50 8 52 3 56 5C59 7 57 11 54 10" />
                <path d="M112 8H74C70 8 68 3 64 5C61 7 63 11 66 10" />
            </g>
            <g fill="currentColor">
                <path d="M60 2L66 8L60 14L54 8Z" />
                <circle cx="8" cy="8" r="1.6" />
                <circle cx="112" cy="8" r="1.6" />
            </g>
        </svg>
    );
}

export function OrnateTitle({
    title,
    subtitle,
    icon,
    className,
}: {
    title: string;
    subtitle?: string;
    icon?: ReactNode;
    className?: string;
}) {
    return (
        <div className={`mb-12 text-center ${className ?? ""}`}>
            <div className="flex items-center justify-center gap-3 px-2">
                <ScrollFlourish className="w-10 shrink-0 text-gold sm:w-14" />
                <h2 className="flex min-w-0 items-center justify-center gap-2 text-center font-serif text-2xl leading-snug font-semibold tracking-[0.2em] text-balance text-gold uppercase sm:text-3xl">
                    {icon}
                    <span>{title}</span>
                </h2>
                <ScrollFlourish className="w-10 shrink-0 -scale-x-100 text-gold sm:w-14" />
            </div>
            <UnderSwirl className="mx-auto mt-2 w-36 text-gold" />
            {subtitle && (
                <p className="mx-auto mt-5 max-w-xl px-4 text-base leading-relaxed text-muted">{subtitle}</p>
            )}
        </div>
    );
}

export function GoldPlate({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <span className={`inline-flex items-center gap-1.5 drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)] ${className ?? ""}`}>
            <ScrollFlourish className="w-8 shrink-0 text-gold" />
            <span
                className="bg-gold-gradient inline-flex items-center gap-2 px-6 py-2.5 font-serif text-base font-semibold text-maroon-dark shadow-[inset_0_0_0_1px_rgba(74,10,10,0.35)]"
                style={{ clipPath: notch(9) }}
            >
                {children}
            </span>
            <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold" />
        </span>
    );
}

export function NotchedPanel({
    children,
    className,
    contentClassName,
    ornate = false,
}: {
    children: ReactNode;
    className?: string;
    contentClassName?: string;
    ornate?: boolean;
}) {
    return (
        <div className={`relative ${className ?? ""}`}>
            <span className="absolute inset-0 bg-gold/70" style={{ clipPath: notch(16) }} aria-hidden="true" />
            <span className="absolute inset-px bg-maroon-dark" style={{ clipPath: notch(15.6) }} aria-hidden="true" />
            <span className="absolute inset-1.5 bg-gold/35" style={{ clipPath: notch(12) }} aria-hidden="true" />
            <span className="absolute inset-1.75 bg-maroon-dark" style={{ clipPath: notch(11.6) }} aria-hidden="true" />
            {ornate && <FiligreeCorners className="size-12 opacity-90" />}
            <div className={`relative ${contentClassName ?? "px-6 py-7"}`}>{children}</div>
        </div>
    );
}
