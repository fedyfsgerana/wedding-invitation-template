import { ArchFrame } from "@/components/ui/ArchFrame";
import { Ornament, PucukRebungBorder, RumahGadang } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

export function ClosingSection() {
    const { site, couple, events } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const year = events[0] ? new Date(events[0].start).getFullYear() : "";
    const hashtag = `#${first.nickname}${second.nickname}${year}`.replace(/\s+/g, "");

    return (
        <section id="penutup" className="text-center">
            <div className="px-6 pt-20 pb-32">
                <Reveal>
                    <ArchFrame
                        src={site.heroImage ?? site.coverImage}
                        alt={`${first.nickname} dan ${second.nickname}`}
                        sizes="16rem"
                        flourish
                        aspectClassName="aspect-4/5"
                        className="mx-auto w-52 sm:w-60"
                    />
                </Reveal>

                <Reveal className="mx-auto mt-10 max-w-md">
                    <p className="text-gold-gradient font-script text-6xl leading-tight">Terima Kasih</p>
                    <Ornament className="mx-auto mt-3 w-52 text-gold" />
                    <p className="mt-6 text-base leading-relaxed text-muted">
                        Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan
                        memberikan doa restu.
                    </p>
                    {site.closingGreeting && (
                        <p className="mt-5 font-serif text-lg font-semibold italic">{site.closingGreeting}</p>
                    )}
                    <p className="mt-8 text-xs font-semibold tracking-[0.4em] text-gold uppercase">Kami yang berbahagia</p>
                    <p className="text-gold-gradient mt-2 font-script text-5xl leading-tight">
                        {first.nickname} &amp; {second.nickname}
                    </p>
                    <p className="mt-1 text-sm text-muted">Beserta keluarga besar kedua mempelai</p>
                    <RumahGadang className="mx-auto mt-8 w-24 text-gold" />
                    <p className="mt-4 text-sm text-muted">
                        Terima kasih atas doa &amp; restunya <span className="text-gold">•</span>{" "}
                        <span className="font-semibold text-gold">{hashtag}</span>
                    </p>
                </Reveal>
            </div>
            <PucukRebungBorder flip />
        </section>
    );
}
