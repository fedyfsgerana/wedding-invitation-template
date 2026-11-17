import { AtSign, Heart } from "lucide-react";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { OrnateTitle, ScrollFlourish, SideVine } from "@/components/ui/Filigree";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import type { Person } from "@/types";

function PersonSlide({ person, role }: { person: Person; role: string }) {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center px-12 py-16 text-center">
            <SideVine className="pointer-events-none absolute top-[18%] left-4 h-64 w-6 text-gold/60 sm:left-8" />
            <SideVine className="pointer-events-none absolute top-[18%] right-4 h-64 w-6 -scale-x-100 text-gold/60 sm:right-8" />

            <Reveal>
                <p className="flex items-center justify-center gap-2 text-sm font-semibold tracking-[0.35em] text-gold uppercase">
                    <Heart className="size-4 fill-current" aria-hidden="true" />
                    {role}
                    <Heart className="size-4 fill-current" aria-hidden="true" />
                </p>
            </Reveal>

            <ArchFrame
                src={person.photo}
                alt={person.fullName}
                sizes="(min-width: 640px) 22rem, 70vw"
                flourish
                className="mt-10 w-60 sm:w-80"
            />

            <Reveal delay={0.2} className="mt-10 flex flex-col items-center">
                <p className="text-gold-gradient font-script text-7xl leading-tight sm:text-8xl">{person.nickname}</p>
                <h3 className="mt-2 font-serif text-2xl leading-snug font-semibold sm:text-3xl">{person.fullName}</h3>
                <Ornament className="mt-4 w-44 text-gold" />
                <p className="mt-4 text-lg leading-relaxed text-muted">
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
                        className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-gold/70 px-5 py-2 text-base text-gold transition hover:bg-gold hover:text-maroon-dark"
                    >
                        <AtSign className="size-4" aria-hidden="true" />
                        {person.instagram}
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
        <section id="mempelai" className="overflow-hidden pt-20">
            <OrnateTitle
                title="Mempelai"
                subtitle="Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami."
            />
            <PersonSlide person={first} role={roleOf(first)} />
            <Reveal className="flex items-center justify-center gap-3" aria-hidden="true">
                <ScrollFlourish className="w-20 text-gold" />
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-gold/70 text-gold">
                    <Heart className="size-6 fill-current" />
                </span>
                <ScrollFlourish className="w-20 -scale-x-100 text-gold" />
            </Reveal>
            <PersonSlide person={second} role={roleOf(second)} />
        </section>
    );
}
