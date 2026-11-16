import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { getOrderedCouple } from "@/lib/couple";
import { formatShortDate } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

export function ClosingSection() {
    const { site, couple, events } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const firstEvent = events[0];

    return (
        <section id="penutup" className="relative overflow-hidden bg-black text-white">
            <Image src={site.coverImage} alt="" fill sizes="100vw" className="object-cover opacity-30 grayscale" />
            <div className="relative z-10 mx-auto flex min-h-svh max-w-5xl flex-col justify-between px-6 pt-24 pb-36 sm:px-10">
                <Reveal className="max-w-xl">
                    <p className="text-[11px] tracking-[0.35em] text-white/60 uppercase">Penutup</p>
                    <p className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
                        Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan
                        memberikan doa restu.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <p className="font-serif text-[clamp(3.5rem,13vw,8rem)] leading-[0.9] tracking-tight">Terima kasih.</p>
                    <p className="mt-8 text-[11px] tracking-[0.35em] text-white/60 uppercase">Kami yang berbahagia</p>
                    <p className="mt-3 font-serif text-4xl sm:text-5xl">
                        {first.nickname} <span className="text-white/60 italic">&amp;</span> {second.nickname}
                    </p>
                </Reveal>

                <div className="flex items-center justify-between border-t border-white/20 pt-6 text-[11px] tracking-[0.35em] text-white/60 uppercase">
                    <span>{site.initials}</span>
                    {firstEvent && <span className="tabular-nums">{formatShortDate(firstEvent.start, site.timezoneLabel)}</span>}
                </div>
            </div>
        </section>
    );
}
