import type { Metadata } from "next";
import Link from "next/link";
import { Ornament } from "@/components/ui/Ornament";

export const metadata: Metadata = {
    title: "Halaman tidak ditemukan",
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <main className="flex min-h-svh items-center justify-center bg-sand px-4 py-10">
            <div className="relative w-full max-w-sm rounded-3xl bg-surface p-10 text-center shadow-sm">
                <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-ornament/40" aria-hidden="true" />
                <div className="relative">
                    <p className="font-serif text-7xl leading-none font-medium text-highlight lining-nums">404</p>
                    <Ornament className="mx-auto mt-4 w-32 text-ornament" />
                    <h1 className="mt-4 font-serif text-2xl font-medium">Halaman tidak ditemukan</h1>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                        Alamat yang Anda buka tidak tersedia. Pastikan link undangan yang Anda terima sudah benar.
                    </p>
                    <Link
                        href="/"
                        className="mt-7 inline-flex items-center justify-center rounded-full bg-accent px-6 py-2.5 text-[11px] font-medium tracking-[0.15em] text-accent-foreground uppercase shadow-sm transition hover:opacity-90"
                    >
                        Ke halaman undangan
                    </Link>
                </div>
            </div>
        </main>
    );
}
