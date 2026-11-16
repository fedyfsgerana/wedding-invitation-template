"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

type ArchFrameProps = {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
    aspectClassName?: string;
    preload?: boolean;
    flourish?: boolean;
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

export function ArchFrame({
    src,
    alt,
    sizes,
    className,
    aspectClassName = "aspect-3/4",
    preload = false,
    flourish = false,
}: ArchFrameProps) {
    const reduceMotion = useReducedMotion();

    return (
        <div className={`relative ${className ?? ""}`}>
            {flourish && (
                <>
                    <SideScroll className="absolute top-1/2 -left-5 h-16 w-5 -translate-y-1/2 text-gold" />
                    <SideScroll className="absolute top-1/2 -right-5 h-16 w-5 -translate-y-1/2 -scale-x-100 text-gold" />
                </>
            )}
            <div className="rounded-t-full border-2 border-gold-dark p-1.5 shadow-xl shadow-black/30">
                <div className={`relative overflow-hidden rounded-t-full border border-gold/70 bg-maroon-dark ${aspectClassName}`}>
                    <motion.div
                        className="absolute inset-0"
                        initial={reduceMotion ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
                        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
