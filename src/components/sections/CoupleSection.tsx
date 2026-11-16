import { AtSign } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import type { Person } from "@/types";

function PersonCard({ person }: { person: Person }) {
    return (
        <div className="flex flex-col items-center text-center">
            <div className="relative aspect-3/4 w-52 overflow-hidden rounded-t-full border-4 border-surface shadow-lg ring-1 ring-accent/40">
                <Image src={person.photo} alt={person.fullName} fill sizes="208px" className="object-cover" />
            </div>
            <p className="mt-6 font-script text-4xl text-accent">{person.nickname}</p>
            <h3 className="mt-2 font-serif text-2xl font-semibold">{person.fullName}</h3>
            <p className="mt-3 text-sm text-muted">{person.childOrder}</p>
            <p className="mt-1 text-sm font-medium">
                {person.father}
                <br />
                &amp; {person.mother}
            </p>
            {person.instagram && (
                <a
                    href={`https://instagram.com/${person.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-accent transition hover:bg-accent-soft"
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
        <section id="mempelai" className="px-6 py-20">
            <SectionTitle
                eyebrow="Kami yang berbahagia"
                title="Mempelai"
                subtitle="Dengan memohon rahmat dan ridha Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan pernikahan kami."
            />
            <div className="mx-auto grid max-w-3xl items-center gap-10 md:grid-cols-[1fr_auto_1fr]">
                <Reveal>
                    <PersonCard person={first} />
                </Reveal>
                <p className="text-center font-script text-6xl text-accent" aria-hidden="true">
                    &amp;
                </p>
                <Reveal delay={0.15}>
                    <PersonCard person={second} />
                </Reveal>
            </div>
        </section>
    );
}
