"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

const tileAspects = ["aspect-3/4", "aspect-square", "aspect-4/5", "aspect-square", "aspect-3/4", "aspect-4/5"];

const controlClass =
    "flex size-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30";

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
        <section id="galeri" className="bg-sand px-6 py-20 sm:py-28">
            <SectionTitle eyebrow="Our Moments" title="Galeri" />
            <ul className="mx-auto max-w-4xl columns-2 gap-3 md:columns-3">
                {gallery.map((image, index) => (
                    <li key={image.src} className="mb-3 break-inside-avoid">
                        <Reveal delay={(index % 3) * 0.08}>
                            <button
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Buka ${image.alt}`}
                                className="group block w-full rounded-2xl bg-surface p-1.5 shadow-sm transition hover:shadow-md"
                            >
                                <span
                                    className={`relative block w-full overflow-hidden rounded-xl bg-sand ${tileAspects[index % tileAspects.length]}`}
                                >
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        sizes="(min-width: 768px) 18rem, 50vw"
                                        className="object-cover transition duration-700 group-hover:scale-105"
                                    />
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
                        className="fixed inset-0 z-70 flex items-center justify-center bg-[#2f2d2a]/95 p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                    >
                        <motion.div
                            key={activeImage.src}
                            className="relative h-full max-h-[80svh] w-full max-w-3xl"
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Image src={activeImage.src} alt={activeImage.alt} fill sizes="100vw" className="object-contain" />
                        </motion.div>

                        <button type="button" onClick={handleControl(close)} aria-label="Tutup" className={`${controlClass} absolute top-4 right-4`}>
                            <X className="size-5" aria-hidden="true" />
                        </button>
                        {total > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={handleControl(showPrevious)}
                                    aria-label="Foto sebelumnya"
                                    className={`${controlClass} absolute top-1/2 left-3 -translate-y-1/2`}
                                >
                                    <ChevronLeft className="size-5" aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleControl(showNext)}
                                    aria-label="Foto berikutnya"
                                    className={`${controlClass} absolute top-1/2 right-3 -translate-y-1/2`}
                                >
                                    <ChevronRight className="size-5" aria-hidden="true" />
                                </button>
                            </>
                        )}
                        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-serif text-lg text-white/80 tabular-nums">
                            {activeIndex + 1} / {total}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
