import { ArchFrame } from "@/components/ui/ArchFrame";
import { ScrollFlourish, SideVine } from "@/components/ui/Filigree";
import { Ornament, PucukRebungBorder, RumahGadang } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

const footerDateFormatter = new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Jakarta",
});

export function ClosingSection() {
    const { site, couple, events } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const firstStart = events[0] ? new Date(events[0].start) : null;
    const year = firstStart ? firstStart.getFullYear() : "";
    const hashtag = `#${first.nickname}${second.nickname}${year}`.replace(/\s+/g, "");
    const footerDate = firstStart ? footerDateFormatter.format(firstStart).replace(/\//g, ".") : "";

    return (
        <section id="penutup" className="relative overflow-hidden text-center">
            <SideVine className="pointer-events-none absolute top-[12%] left-1 h-72 w-8 text-gold/70" />
            <SideVine className="pointer-events-none absolute top-[12%] right-1 h-72 w-8 -scale-x-100 text-gold/70" />
            <SideVine className="pointer-events-none absolute top-[55%] left-1 h-72 w-8 text-gold/70" />
            <SideVine className="pointer-events-none absolute top-[55%] right-1 h-72 w-8 -scale-x-100 text-gold/70" />

            <div className="px-10 pt-20 pb-32">
                <ArchFrame
                    src={site.heroImage ?? site.coverImage}
                    alt={`${first.nickname} dan ${second.nickname}`}
                    sizes="16rem"
                    flourish
                    aspectClassName="aspect-4/5"
                    className="mx-auto w-52 sm:w-60"
                />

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
                </Reveal>

                <Reveal className="mt-10">
                    <RumahGadang className="mx-auto w-56 text-gold sm:w-64" />
                </Reveal>

                <Reveal className="mt-10">
                    <div className="mx-auto h-px max-w-md bg-linear-to-r from-transparent via-gold/70 to-transparent" aria-hidden="true" />
                    <div className="mt-5 flex items-center justify-center gap-2">
                        <ScrollFlourish className="w-8 shrink-0 text-gold" />
                        <p className="font-serif text-sm font-semibold tracking-wide sm:text-base">
                            {first.nickname} &amp; {second.nickname}
                            {footerDate && <span className="mx-2 text-gold">•</span>}
                            {footerDate}
                            <span className="mx-2 text-gold">•</span>
                            <span className="text-gold">{hashtag}</span>
                        </p>
                        <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold" />
                    </div>
                </Reveal>
            </div>
            <PucukRebungBorder flip />
        </section>
    );
}
