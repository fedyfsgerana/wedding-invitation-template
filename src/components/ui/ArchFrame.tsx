"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";

type ArchFrameProps = {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
    aspectClassName?: string;
    preload?: boolean;
    flourish?: boolean;
    crown?: boolean;
    below?: ReactNode;
    delay?: number;
};

const ease = [0.22, 1, 0.36, 1] as const;
const duration = 0.8;

const crownFlowers = [162, 138, 114, 90, 66, 42, 18].map((angle) => {
    const radians = (angle * Math.PI) / 180;
    return {
        x: Number((50 + 46 * Math.cos(radians)).toFixed(2)),
        y: Number((50 - 46 * Math.sin(radians)).toFixed(2)),
        large: angle === 90,
    };
});

const containerVariants: Variants = {
    hidden: { opacity: 0.3, y: 50, filter: "blur(8px)" },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration, ease, delay },
    }),
};

const frameVariants: Variants = {
    hidden: { borderWidth: 1, boxShadow: "0 0 0px rgba(212, 175, 106, 0)" },
    visible: (delay: number) => ({
        borderWidth: 2,
        boxShadow: "0 0 32px rgba(212, 175, 106, 0.45)",
        transition: { duration, ease, delay },
    }),
};

const maskVariants: Variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
    visible: (delay: number) => ({
        clipPath: "inset(0% 0% 0% 0%)",
        transition: { duration, ease, delay },
    }),
};

const zoomVariants: Variants = {
    hidden: { scale: 1.12 },
    visible: (delay: number) => ({
        scale: 1,
        transition: { duration: duration * 1.5, ease, delay },
    }),
};

const finishVariants: Variants = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: (delay: number) => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease, delay: delay + duration * 0.7 },
    }),
};

function SideScroll({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 20 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            aria-hidden="true"
            className={className}
        >
            <path d="M16 2C6 10 6 22 14 28C6 34 6 46 16 54" />
            <path d="M14 28C10 28 6 30 6 34C6 38 10 38 11 35" />
            <path d="M14 28C10 28 6 26 6 22C6 18 10 18 11 21" />
            <circle cx="16" cy="60" r="1.6" fill="currentColor" />
            <circle cx="16" cy="2" r="1.6" fill="currentColor" />
        </svg>
    );
}

function FlowerCrown() {
    return (
        <svg viewBox="0 0 100 50" fill="currentColor" aria-hidden="true" className="h-full w-full overflow-visible">
            <path d="M4 50A46 46 0 0 1 96 50" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 2" />
            {crownFlowers.map((flower) => {
                const petal = flower.large ? 2.2 : 1.5;
                const radius = flower.large ? 1.5 : 1.05;
                return (
                    <g key={`${flower.x}-${flower.y}`} transform={`translate(${flower.x} ${flower.y})`}>
                        <circle cx="0" cy={-petal} r={radius} />
                        <circle cx={petal} cy="0" r={radius} />
                        <circle cx="0" cy={petal} r={radius} />
                        <circle cx={-petal} cy="0" r={radius} />
                        <circle cx="0" cy="0" r={radius * 0.75} fill="#4a0a0a" />
                    </g>
                );
            })}
        </svg>
    );
}

export function ArchFrame({
    src,
    alt,
    sizes,
    className,
    aspectClassName = "aspect-3/4",
    preload = false,
    flourish = false,
    crown = true,
    below,
    delay = 0,
}: ArchFrameProps) {
    const reduceMotion = useReducedMotion();
    const animation = reduceMotion
        ? { initial: false as const, animate: "visible" }
        : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-40px" } };

    return (
        <motion.div
            className={`group relative ${className ?? ""}`}
            variants={containerVariants}
            custom={delay}
            {...animation}
        >
            <div className="relative">
                {flourish && (
                    <>
                        <SideScroll className="absolute top-1/2 -left-5 h-16 w-5 -translate-y-1/2 text-gold" />
                        <SideScroll className="absolute top-1/2 -right-5 h-16 w-5 -translate-y-1/2 -scale-x-100 text-gold" />
                    </>
                )}

                {crown && (
                    <motion.div
                        className="pointer-events-none absolute -top-2.5 -left-2.5 z-10 aspect-2/1 w-[calc(100%+1.25rem)] text-gold"
                        variants={finishVariants}
                        custom={delay}
                    >
                        <FlowerCrown />
                    </motion.div>
                )}

                <motion.div
                    className="rounded-t-full border-solid border-gold-dark p-1.5 transition-shadow duration-500 group-hover:shadow-[0_0_44px_rgba(212,175,106,0.6)]"
                    variants={frameVariants}
                    custom={delay}
                >
                    <div className={`relative overflow-hidden rounded-t-full border border-gold/70 bg-maroon-dark ${aspectClassName}`}>
                        <motion.div className="absolute inset-0" variants={maskVariants} custom={delay}>
                            <motion.div className="absolute inset-0" variants={zoomVariants} custom={delay}>
                                <Image
                                    src={src}
                                    alt={alt}
                                    fill
                                    sizes={sizes}
                                    preload={preload}
                                    className="object-cover transition duration-700 ease-out group-hover:scale-105"
                                />
                            </motion.div>
                            <div
                                className="pointer-events-none absolute inset-0 bg-linear-to-t from-maroon-dark/45 via-transparent to-transparent"
                                aria-hidden="true"
                            />
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {below && (
                <motion.div className="mt-4 flex justify-center" variants={finishVariants} custom={delay}>
                    {below}
                </motion.div>
            )}
        </motion.div>
    );
}
