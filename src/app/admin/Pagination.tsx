"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
};

type PageItem = number | "gap";

function getPageItems(page: number, totalPages: number): PageItem[] {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);
    const pages = [1, totalPages, page - 1, page, page + 1]
        .filter((value) => value >= 1 && value <= totalPages)
        .filter((value, index, list) => list.indexOf(value) === index)
        .sort((a, b) => a - b);
    return pages.flatMap<PageItem>((value, index) => {
        const previous = pages[index - 1];
        return previous !== undefined && value - previous > 1 ? ["gap", value] : [value];
    });
}

const navButtonClass =
    "flex size-9 items-center justify-center rounded-lg border border-[#d9cbbb] bg-white text-[#2b1a17] transition hover:bg-[#f5efe8] disabled:pointer-events-none disabled:opacity-40";

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
    if (totalPages <= 1) return null;

    return (
        <nav aria-label="Navigasi halaman" className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-[13px] text-[#6b5a55]">
                Halaman {page} dari {totalPages}
            </p>
            <div className="flex items-center gap-1.5">
                <button
                    type="button"
                    onClick={() => onChange(page - 1)}
                    disabled={page === 1}
                    aria-label="Halaman sebelumnya"
                    className={navButtonClass}
                >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                {getPageItems(page, totalPages).map((item, index) =>
                    item === "gap" ? (
                        <span key={`gap-${index}`} className="px-1 text-sm text-[#6b5a55]" aria-hidden="true">
                            …
                        </span>
                    ) : (
                        <button
                            key={item}
                            type="button"
                            onClick={() => onChange(item)}
                            aria-label={`Halaman ${item}`}
                            aria-current={item === page ? "page" : undefined}
                            className={`flex size-9 items-center justify-center rounded-lg text-sm tabular-nums transition ${item === page
                                ? "bg-[#7a1a1a] font-semibold text-white"
                                : "text-[#2b1a17] hover:bg-[#f5efe8]"
                                }`}
                        >
                            {item}
                        </button>
                    ),
                )}
                <button
                    type="button"
                    onClick={() => onChange(page + 1)}
                    disabled={page === totalPages}
                    aria-label="Halaman berikutnya"
                    className={navButtonClass}
                >
                    <ChevronRight className="size-4" aria-hidden="true" />
                </button>
            </div>
        </nav>
    );
}
