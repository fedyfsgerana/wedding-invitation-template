"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import { useId, type ReactNode } from "react";
import { ScrollFlourish, SideVine } from "@/components/ui/Filigree";

type ArchFrameProps = {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
    aspectClassName?: string;
    preload?: boolean;
    eager?: boolean;
    flourish?: boolean;
    crown?: boolean;
    below?: ReactNode;
    delay?: number;
};

const ease = [0.22, 1, 0.36, 1] as const;
const duration = 0.8;

function mihrabPath(inset: number, scale = 100) {
    const size = (100 - inset * 2) / 100;
    const point = (x: number, y: number) =>
        `${(((inset + x * size) * scale) / 100).toFixed(4)} ${(((inset + y * size) * scale) / 100).toFixed(4)}`;
    return [
        `M${point(0, 100)}`,
        `L${point(0, 30)}`,
        `L${point(6, 30)}`,
        `L${point(6, 24)}`,
        `Q${point(6, 12)} ${point(28, 9)}`,
        `Q${point(45, 6)} ${point(50, 0)}`,
        `Q${point(55, 6)} ${point(72, 9)}`,
        `Q${point(94, 12)} ${point(94, 24)}`,
        `L${point(94, 30)}`,
        `L${point(100, 30)}`,
        `L${point(100, 100)}`,
        "Z",
    ].join("");
}

const clipShape = mihrabPath(0, 1);
const outerLine = mihrabPath(0);
const middleLine = mihrabPath(2.5);
const innerLine = mihrabPath(4.5);

const containerVariants: Variants = {
    hidden: { opacity: 0.3, y: 50, filter: "blur(8px)" },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration, ease, delay },
    }),
};

const outlineVariants: Variants = {
    hidden: { opacity: 0.35, filter: "drop-shadow(0 0 0px rgba(212, 175, 106, 0))" },
    visible: (delay: number) => ({
        opacity: 1,
        filter: "drop-shadow(0 0 6px rgba(212, 175, 106, 0.6))",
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

function CrownFlower() {
    const petals = [0, 60, 120, 180, 240, 300];
    return (
        <svg viewBox="-10 -10 20 20" fill="currentColor" aria-hidden="true" className="size-6 shrink-0">
            {petals.map((angle) => (
                <ellipse key={angle} cx="0" cy="-5" rx="2.4" ry="4.4" transform={`rotate(${angle})`} />
            ))}
            <circle r="2.6" fill="#4a0a0a" />
            <circle r="1.2" />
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
    eager = false,
    flourish = false,
    crown = true,
    below,
    delay = 0,
}: ArchFrameProps) {
    const reduceMotion = useReducedMotion();
    const rawId = useId();
    const clipId = `mihrab-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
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
            <div className={`relative ${aspectClassName}`}>
                <svg width="0" height="0" className="absolute" aria-hidden="true">
                    <defs>
                        <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                            <path d={clipShape} />
                        </clipPath>
                    </defs>
                </svg>

                {flourish && (
                    <>
                        <SideVine className="absolute top-[34%] -left-7 h-1/2 w-6 text-gold" />
                        <SideVine className="absolute top-[34%] -right-7 h-1/2 w-6 -scale-x-100 text-gold" />
                    </>
                )}

                {crown && (
                    <motion.div
                        className="pointer-events-none absolute inset-x-[14%] -top-3 z-10 flex items-center justify-center text-gold"
                        variants={finishVariants}
                        custom={delay}
                    >
                        <ScrollFlourish className="w-full -scale-x-100" />
                        <CrownFlower />
                        <ScrollFlourish className="w-full" />
                    </motion.div>
                )}

                <div className="absolute inset-[6%]" style={{ clipPath: `url(#${clipId})` }}>
                    <div className="relative h-full w-full bg-maroon-dark">
                        <motion.div className="absolute inset-0" variants={maskVariants} custom={delay}>
                            <motion.div className="absolute inset-0" variants={zoomVariants} custom={delay}>
                                <Image
                                    src={src}
                                    alt={alt}
                                    fill
                                    sizes={sizes}
                                    preload={preload}
                                    loading={eager ? "eager" : undefined}
                                    className="object-cover transition duration-700 ease-out group-hover:scale-105"
                                />
                            </motion.div>
                            <div
                                className="pointer-events-none absolute inset-0 bg-linear-to-t from-maroon-dark/45 via-transparent to-transparent"
                                aria-hidden="true"
                            />
                        </motion.div>
                    </div>
                </div>

                <motion.svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    fill="none"
                    stroke="currentColor"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-gold"
                    variants={outlineVariants}
                    custom={delay}
                >
                    <path d={outerLine} strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
                    <path d={middleLine} strokeWidth="0.8" vectorEffect="non-scaling-stroke" opacity="0.7" />
                    <path d={innerLine} strokeWidth="0.8" vectorEffect="non-scaling-stroke" opacity="0.5" />
                </motion.svg>
            </div>

            {below && (
                <motion.div className="mt-4 flex justify-center" variants={finishVariants} custom={delay}>
                    {below}
                </motion.div>
            )}
        </motion.div>
    );
}
