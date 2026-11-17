import type { Metadata } from "next";
import { Heart } from "lucide-react";
import { Ornament, PucukRebungBorder, RumahGadang } from "@/components/ui/Ornament";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

export const metadata: Metadata = {
    title: "Undangan Tidak Ditemukan",
    robots: { index: false, follow: false },
};

const corners = [
    "-top-1.5 -left-1.5",
    "-top-1.5 -right-1.5",
    "-bottom-1.5 -left-1.5",
    "-bottom-1.5 -right-1.5",
];

export default function NotFound() {
    const [first, second] = getOrderedCouple(weddingData.couple);

    return (
        <main className="flex min-h-svh flex-col justify-between bg-background text-center">
            <PucukRebungBorder />

            <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
                <RumahGadang className="w-28 text-gold" />
                <p className="text-gold-gradient mt-6 font-script text-8xl leading-none">404</p>
                <Ornament className="mx-auto mt-4 w-48 text-gold" />

                <div className="relative mt-8 w-full max-w-sm border border-gold/70 bg-maroon-dark/60 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
                    {corners.map((position) => (
                        <span
                            key={position}
                            className={`absolute size-3 rotate-45 border border-gold bg-maroon-dark ${position}`}
                            aria-hidden="true"
                        />
                    ))}
                    <div className="border border-gold/35 px-6 py-6">
                        <h1 className="flex items-center justify-center gap-1.5 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
                            <Heart className="size-3 fill-current" aria-hidden="true" />
                            Undangan Tidak Ditemukan
                            <Heart className="size-3 fill-current" aria-hidden="true" />
                        </h1>
                        <p className="mt-4 text-base leading-relaxed text-muted">
                            Mohon maaf, link yang Anda buka tidak terdaftar atau kurang lengkap.
                        </p>
                        <p className="mt-3 text-base leading-relaxed text-muted">
                            Silakan buka kembali link undangan yang dikirimkan kepada Anda, atau hubungi pihak mempelai.
                        </p>
                    </div>
                </div>

                <p className="mt-10 text-xs tracking-[0.45em] text-gold uppercase">The Wedding of</p>
                <p className="text-gold-gradient mt-1 font-script text-4xl leading-tight">
                    {first.nickname} &amp; {second.nickname}
                </p>
            </div>

            <PucukRebungBorder flip />
        </main>
    );
}
