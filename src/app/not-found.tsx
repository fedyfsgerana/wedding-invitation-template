import type { Metadata } from "next";
import { PageFrame } from "@/components/layout/PageFrame";
import { NotchedPanel, ScrollFlourish } from "@/components/ui/Filigree";
import { Ornament, RumahGadang } from "@/components/ui/Ornament";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

export const metadata: Metadata = {
    title: "Undangan Tidak Ditemukan",
    robots: { index: false, follow: false },
};

export default function NotFound() {
    const [first, second] = getOrderedCouple(weddingData.couple);

    return (
        <main className="relative flex min-h-svh flex-col items-center justify-center px-8 py-20 text-center">
            <PageFrame />

            <RumahGadang className="w-28 text-gold" />
            <p className="text-gold-gradient mt-6 font-script text-8xl leading-none">404</p>
            <Ornament className="mx-auto mt-4 w-48 text-gold" />

            <NotchedPanel
                className="mt-8 w-full max-w-sm shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
                contentClassName="px-6 py-8"
            >
                <div className="flex items-center justify-center gap-2">
                    <ScrollFlourish className="w-8 shrink-0 text-gold" />
                    <h1 className="font-serif text-lg font-bold tracking-[0.12em] text-gold uppercase">Tidak Ditemukan</h1>
                    <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold" />
                </div>
                <p className="mt-4 text-base leading-relaxed text-muted">
                    Mohon maaf, link yang Anda buka tidak terdaftar atau kurang lengkap.
                </p>
                <p className="mt-3 text-base leading-relaxed text-muted">
                    Silakan buka kembali link undangan yang dikirimkan kepada Anda, atau hubungi pihak mempelai.
                </p>
            </NotchedPanel>

            <p className="mt-10 text-xs tracking-[0.45em] text-gold uppercase">The Wedding of</p>
            <p className="text-gold-gradient mt-1 font-script text-4xl leading-tight whitespace-nowrap">
                {first.nickname} &amp; {second.nickname}
            </p>
        </main>
    );
}
