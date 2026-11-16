import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { getCoupleTitle } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

export function ClosingSection() {
    const { site, couple } = weddingData;

    return (
        <section
            id="penutup"
            className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 pt-24 pb-36 text-center text-white"
        >
            <Image src={site.coverImage} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-black/60" />
            <Reveal className="relative z-10 max-w-lg">
                <p className="font-serif text-lg leading-relaxed">
                    Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan
                    memberikan doa restu.
                </p>
                <p className="mt-6 text-sm text-white/80">Atas kehadiran dan doa restunya, kami ucapkan terima kasih.</p>
                <p className="mt-10 text-xs tracking-[0.3em] uppercase">Kami yang berbahagia</p>
                <p className="mt-3 font-script text-6xl">{getCoupleTitle(couple)}</p>
                <p className="mt-4 text-sm text-white/80">Beserta keluarga besar kedua mempelai</p>
                <div className="mx-auto mt-10 flex size-16 items-center justify-center rounded-full border border-white/50 font-serif text-lg">
                    {site.initials}
                </div>
            </Reveal>
        </section>
    );
}
