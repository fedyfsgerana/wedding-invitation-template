"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

const tileLayouts = ["col-span-2 row-span-2", "", "", "row-span-2", "", "col-span-2 md:col-span-1"];

const controlClass =
    "flex size-12 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-black";

function pad(value: number) {
    return String(value).padStart(2, "0");
}

export function GallerySection() {
    const { gallery } = weddingData;
    const total = gallery.length;
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const isOpen = activeIndex !== null;

    const close = useCallback(() => setActiveIndex(null), []);
    const showNext = useCallback(
        () => setActiveIndex((current) => (current === null ? current : (current + 1) % total)),
        [total],
    );
    const showPrevious = useCallback(
        () => setActiveIndex((current) => (current === null ? current : (current - 1 + total) % total)),
        [total],
    );

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") close();
            if (event.key === "ArrowRight") showNext();
            if (event.key === "ArrowLeft") showPrevious();
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, close, showNext, showPrevious]);

    if (total === 0) return null;

    const activeImage = activeIndex === null ? null : gallery[activeIndex];

    const handleControl = (action: () => void) => (event: MouseEvent) => {
        event.stopPropagation();
        action();
    };

    return (
        <section id="galeri" className="px-6 py-24 sm:px-10 sm:py-32">
            <SectionTitle index="06" eyebrow="Galeri" title="Potret kebersamaan" />
            <ul className="mx-auto grid max-w-5xl auto-rows-40 grid-flow-dense grid-cols-2 gap-2 sm:auto-rows-56 md:grid-cols-4 md:gap-3">
                {gallery.map((image, index) => (
                    <li key={image.src} className={tileLayouts[index % tileLayouts.length]}>
                        <Reveal delay={(index % 4) * 0.06} className="h-full">
                            <button
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Buka ${image.alt}`}
                                className="group relative block h-full w-full overflow-hidden rounded-sm bg-accent-soft"
                            >
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    sizes="(min-width: 768px) 32rem, 50vw"
                                    className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                                />
                                <span className="absolute bottom-3 left-3 text-[11px] tracking-[0.3em] text-white opacity-0 transition group-hover:opacity-100 tabular-nums">
                                    {pad(index + 1)}
                                </span>
                            </button>
                        </Reveal>
                    </li>
                ))}
            </ul>

            <AnimatePresence>
                {activeImage && activeIndex !== null && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeImage.alt}
                        className="fixed inset-0 z-70 flex flex-col bg-black/95 text-white"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                    >
                        <div className="flex items-center justify-between px-6 py-5">
                            <p className="text-[11px] tracking-[0.35em] text-white/70 tabular-nums">
                                {pad(activeIndex + 1)} / {pad(total)}
                            </p>
                            <button type="button" onClick={handleControl(close)} aria-label="Tutup" className={controlClass}>
                                <X className="size-5" aria-hidden="true" />
                            </button>
                        </div>

                        <motion.div
                            key={activeImage.src}
                            className="relative mx-4 flex-1"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Image src={activeImage.src} alt={activeImage.alt} fill sizes="100vw" className="object-contain" />
                        </motion.div>

                        <div className="flex items-center justify-center gap-3 px-6 py-6">
                            {total > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={handleControl(showPrevious)}
                                        aria-label="Foto sebelumnya"
                                        className={controlClass}
                                    >
                                        <ArrowLeft className="size-5" aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleControl(showNext)}
                                        aria-label="Foto berikutnya"
                                        className={controlClass}
                                    >
                                        <ArrowRight className="size-5" aria-hidden="true" />
                                    </button>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
