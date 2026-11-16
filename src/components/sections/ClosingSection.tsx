import Image from "next/image";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

export function ClosingSection() {
    const { site, couple } = weddingData;
    const [first, second] = getOrderedCouple(couple);

    return (
        <section id="penutup" className="relative overflow-hidden px-6 pt-24 pb-36 text-center">
            <Image src={site.coverImage} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-background/85" />
            <div className="pointer-events-none absolute inset-4 border border-ornament/40 sm:inset-6" aria-hidden="true" />

            <Reveal className="relative mx-auto max-w-md">
                <Ornament className="mx-auto w-40 text-ornament" />
                <p className="mt-8 text-sm leading-relaxed text-muted">
                    Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan
                    memberikan doa restu.
                </p>
                <p className="mt-4 text-sm text-muted">Atas kehadiran dan doa restunya, kami ucapkan terima kasih.</p>
                <p className="mt-10 text-[11px] tracking-[0.4em] text-muted uppercase">Kami yang berbahagia</p>
                <p className="mt-3 font-script text-6xl leading-tight text-accent">
                    {first.nickname} <span className="text-highlight">&amp;</span> {second.nickname}
                </p>
                <p className="mt-2 text-xs text-muted">Beserta keluarga besar kedua mempelai</p>
                <div className="mx-auto mt-10 flex size-20 items-center justify-center rounded-full border border-ornament font-serif text-xl tracking-widest text-highlight">
                    {site.initials}
                </div>
                <Ornament className="mx-auto mt-8 w-40 rotate-180 text-ornament" />
            </Reveal>
        </section>
    );
}
