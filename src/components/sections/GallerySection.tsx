"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { PucukRebungBorder } from "@/components/ui/Ornament";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

const controlClass =
    "flex size-11 items-center justify-center rounded-full border border-gold/70 bg-maroon-dark/60 text-gold transition hover:bg-gold hover:text-maroon-dark";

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
        <section id="galeri" className="bg-maroon-dark/25">
            <PucukRebungBorder />
            <div className="px-4 py-16 sm:px-6 sm:py-20">
                <SectionTitle title="Gallery" icon={<Images className="size-5" aria-hidden="true" />} />
                <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-x-6 gap-y-9 pb-10 sm:grid-cols-3 sm:gap-x-8">
                    {gallery.map((image, index) => (
                        <li key={image.src} className="even:translate-y-8 sm:even:translate-y-0 sm:nth-[3n+2]:translate-y-10">
                            <button
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Buka ${image.alt}`}
                                className="block w-full transition duration-500 hover:-translate-y-1.5"
                            >
                                <ArchFrame
                                    src={image.src}
                                    alt={image.alt}
                                    sizes="(min-width: 640px) 15rem, 45vw"
                                    delay={(index % 3) * 0.12}
                                />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            <PucukRebungBorder flip />

            <AnimatePresence>
                {activeImage && activeIndex !== null && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeImage.alt}
                        className="fixed inset-0 z-70 flex items-center justify-center bg-maroon-dark/95 p-4"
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

                        <button
                            type="button"
                            onClick={handleControl(close)}
                            aria-label="Tutup"
                            className={`${controlClass} absolute top-4 right-4`}
                        >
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
                        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-serif text-lg text-gold tabular-nums">
                            {activeIndex + 1} / {total}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
