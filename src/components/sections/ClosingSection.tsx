import { Music } from "lucide-react";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { ScrollFlourish, SideVine } from "@/components/ui/Filigree";
import { Ornament, RumahGadang } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getOrderedCouple } from "@/lib/couple";
import { musicCredit, weddingData } from "@/lib/weddingData";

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
            <SideVine className="pointer-events-none absolute top-[12%] left-4 h-72 w-6 text-gold/60 sm:left-8" />
            <SideVine className="pointer-events-none absolute top-[12%] right-4 h-72 w-6 -scale-x-100 text-gold/60 sm:right-8" />
            <SideVine className="pointer-events-none absolute top-[55%] left-4 h-72 w-6 text-gold/60 sm:left-8" />
            <SideVine className="pointer-events-none absolute top-[55%] right-4 h-72 w-6 -scale-x-100 text-gold/60 sm:right-8" />

            <div className="px-12 pt-20 pb-40 sm:px-16 lg:px-24">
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
                    <Ornament className="mx-auto mt-3 w-52 max-w-full text-gold" />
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
                    <RumahGadang className="mx-auto w-48 max-w-full text-gold sm:w-64" />
                </Reveal>

                <Reveal className="mx-auto mt-10 max-w-md">
                    <div className="h-px bg-linear-to-r from-transparent via-gold/70 to-transparent" aria-hidden="true" />

                    <div className="mt-6 flex items-center justify-center gap-3">
                        <ScrollFlourish className="w-8 shrink-0 text-gold sm:w-12" />
                        <p className="text-gold-gradient font-script text-4xl leading-tight whitespace-nowrap sm:text-5xl">
                            {first.nickname} &amp; {second.nickname}
                        </p>
                        <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold sm:w-12" />
                    </div>

                    <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-serif text-sm font-semibold tracking-wide sm:text-base">
                        {footerDate && <span className="whitespace-nowrap">{footerDate}</span>}
                        {footerDate && <span className="text-gold" aria-hidden="true">•</span>}
                        <span className="whitespace-nowrap text-gold">{hashtag}</span>
                    </p>

                    {musicCredit && (
                        <div className="mt-8 text-muted">
                            <p className="inline-flex flex-wrap items-center justify-center gap-x-1 text-[11px] leading-relaxed">
                                <Music className="size-3 shrink-0 text-gold" aria-hidden="true" />
                                <span>Musik:</span>
                                <span className="font-semibold text-foreground">&ldquo;{musicCredit.title}&rdquo;</span>
                                <span>oleh</span>
                                <span className="font-semibold text-foreground">{musicCredit.artist}</span>
                            </p>
                            <p className="mx-auto mt-1 max-w-64 text-[9px] leading-snug text-muted/70">
                                &copy; Hak cipta lagu milik penyanyi, pencipta, dan pemegang hak masing-masing.
                            </p>
                        </div>
                    )}
                </Reveal>
            </div>
        </section>
    );
}
