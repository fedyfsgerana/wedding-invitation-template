import { AtSign, Heart } from "lucide-react";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import type { Person } from "@/types";

function PersonColumn({ person, role, delay }: { person: Person; role: string; delay: number }) {
    return (
        <div className="flex flex-col items-center text-center">
            <ArchFrame src={person.photo} alt={person.fullName} sizes="14rem" delay={delay} className="w-32 sm:w-48" />
            <Reveal delay={delay + 0.2} className="flex flex-col items-center">
                <p className="mt-5 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.25em] text-gold uppercase sm:text-xs">
                    <Heart className="size-3.5 fill-current" aria-hidden="true" />
                    {role}
                </p>
                <p className="text-gold-gradient mt-1 font-script text-4xl leading-tight sm:text-5xl">{person.nickname}</p>
                <h3 className="mt-1 font-serif text-base leading-snug font-semibold sm:text-xl">{person.fullName}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {person.childOrder}
                    <br />
                    <span className="text-foreground">{person.father}</span>
                    <br />
                    <span className="text-foreground">&amp; {person.mother}</span>
                </p>
                {person.instagram && (
                    <a
                        href={`https://instagram.com/${person.instagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex max-w-full items-center gap-1 rounded-full border border-gold/70 px-3 py-1 text-xs text-gold transition hover:bg-gold hover:text-maroon-dark sm:text-sm"
                    >
                        <AtSign className="size-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{person.instagram}</span>
                    </a>
                )}
            </Reveal>
        </div>
    );
}

export function CoupleSection() {
    const { couple } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const roleOf = (person: Person) => (person === couple.groom ? "Mempelai Pria" : "Mempelai Wanita");

    return (
        <section id="mempelai" className="px-4 py-20 sm:px-6 sm:py-24">
            <SectionTitle
                title="Mempelai"
                icon={<Heart className="size-5 fill-current" aria-hidden="true" />}
                subtitle="Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami."
            />
            <div className="mx-auto grid max-w-3xl grid-cols-[1fr_auto_1fr] gap-3 sm:gap-8">
                <PersonColumn person={first} role={roleOf(first)} delay={0} />
                <div className="flex flex-col items-center py-6" aria-hidden="true">
                    <span className="w-px flex-1 bg-linear-to-b from-transparent via-gold/70 to-gold/70" />
                    <span className="my-3 flex size-9 items-center justify-center rounded-full border border-gold/70 text-gold">
                        <Heart className="size-4 fill-current" />
                    </span>
                    <span className="w-px flex-1 bg-linear-to-b from-gold/70 via-gold/70 to-transparent" />
                </div>
                <PersonColumn person={second} role={roleOf(second)} delay={0.15} />
            </div>
        </section>
    );
}
