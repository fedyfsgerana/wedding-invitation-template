import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import type { Person } from "@/types";

type PersonCardProps = {
    person: Person;
    role: string;
};

function PersonCard({ person, role }: PersonCardProps) {
    return (
        <article>
            <div className="relative aspect-3/4 overflow-hidden rounded-sm bg-accent-soft">
                <Image
                    src={person.photo}
                    alt={person.fullName}
                    fill
                    sizes="(min-width: 768px) 28rem, 100vw"
                    className="object-cover grayscale transition duration-700 hover:grayscale-0"
                />
            </div>
            <p className="mt-6 text-[11px] tracking-[0.35em] text-muted uppercase">{role}</p>
            <h3 className="mt-3 font-serif text-5xl leading-none sm:text-6xl">{person.nickname}</h3>
            <p className="mt-3 text-base font-medium">{person.fullName}</p>
            <div className="mt-5 border-t border-border pt-5 text-sm leading-relaxed">
                <p className="text-muted">{person.childOrder}</p>
                <p>{person.father}</p>
                <p>{person.mother}</p>
            </div>
            {person.instagram && (
                <a
                    href={`https://instagram.com/${person.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 inline-flex items-center gap-1.5 border-b border-foreground pb-0.5 text-sm font-medium"
                >
                    @{person.instagram}
                    <ArrowUpRight
                        className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                    />
                </a>
            )}
        </article>
    );
}

export function CoupleSection() {
    const { couple } = weddingData;
    const [first, second] = getOrderedCouple(couple);
    const roleOf = (person: Person) => (person === couple.groom ? "Mempelai Pria" : "Mempelai Wanita");

    return (
        <section id="mempelai" className="px-6 py-24 sm:px-10 sm:py-32">
            <SectionTitle
                index="02"
                eyebrow="Mempelai"
                title="Dua jiwa, satu perjalanan"
                subtitle="Dengan memohon rahmat Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan pernikahan kami."
            />
            <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2 md:gap-12">
                <Reveal>
                    <PersonCard person={first} role={roleOf(first)} />
                </Reveal>
                <Reveal delay={0.15} className="md:mt-32">
                    <PersonCard person={second} role={roleOf(second)} />
                </Reveal>
            </div>
        </section>
    );
}
