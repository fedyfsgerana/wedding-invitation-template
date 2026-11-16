import { AtSign } from "lucide-react";
import { ArchFrame } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import type { Person } from "@/types";

function PersonCard({ person }: { person: Person }) {
    return (
        <div className="flex flex-col items-center text-center">
            <ArchFrame src={person.photo} alt={person.fullName} sizes="15rem" className="w-52 sm:w-60" />
            <p className="mt-6 font-script text-5xl leading-tight text-accent">{person.nickname}</p>
            <h3 className="mt-1 font-serif text-2xl font-medium">{person.fullName}</h3>
            <p className="mt-3 text-xs tracking-[0.15em] text-highlight uppercase">{person.childOrder}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {person.father}
                <br />
                &amp; {person.mother}
            </p>
            {person.instagram && (
                <a
                    href={`https://instagram.com/${person.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-muted transition hover:border-accent hover:text-foreground"
                >
                    <AtSign className="size-3.5" aria-hidden="true" />
                    {person.instagram}
                </a>
            )}
        </div>
    );
}

export function CoupleSection() {
    const [first, second] = getOrderedCouple(weddingData.couple);

    return (
        <section id="mempelai" className="bg-sand px-6 py-20 sm:py-28">
            <SectionTitle
                eyebrow="Mempelai"
                title="Kami yang berbahagia"
                subtitle="Dengan memohon rahmat dan ridha Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan pernikahan kami."
            />
            <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[1fr_auto_1fr]">
                <Reveal>
                    <PersonCard person={first} />
                </Reveal>
                <p className="text-center font-script text-7xl text-highlight" aria-hidden="true">
                    &amp;
                </p>
                <Reveal delay={0.15}>
                    <PersonCard person={second} />
                </Reveal>
            </div>
        </section>
    );
}
