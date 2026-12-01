import { AtSign, Heart } from "lucide-react";
import Image from "next/image";
import {
  NotchedPanel,
  OrnateTitle,
  ScrollFlourish,
} from "@/components/ui/Filigree";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";
import type { Person } from "@/types";

function PersonCard({ person, role }: { person: Person; role: string }) {
  return (
    <Reveal className="mx-auto w-full max-w-md">
      <NotchedPanel
        className="shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
        contentClassName="px-4 py-8 text-center sm:px-6"
      >
        <div className="flex items-center justify-center gap-2">
          <ScrollFlourish className="w-8 shrink-0 text-gold" />
          <h3 className="font-serif text-lg font-bold tracking-widest whitespace-nowrap text-gold uppercase sm:text-2xl sm:tracking-[0.15em]">
            {role}
          </h3>
          <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold" />
        </div>

        <div className="mt-6 border border-gold/60 p-1">
          <div className="relative aspect-4/5 w-full overflow-hidden bg-maroon-dark">
            <Image
              src={person.photo}
              alt={person.fullName}
              fill
              sizes="(min-width: 640px) 28rem, 92vw"
              className="object-cover"
            />
          </div>
        </div>

        <p className="text-gold-gradient mt-8 font-script text-7xl leading-tight sm:text-8xl">
          {person.nickname}
        </p>
        <h4 className="mt-2 font-serif text-2xl leading-snug font-semibold sm:text-3xl">
          {person.fullName}
        </h4>
        <Ornament className="mx-auto mt-4 w-44 text-gold" />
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
      </NotchedPanel>
    </Reveal>
  );
}

export function CoupleSection() {
  const { couple } = weddingData;
  const [first, second] = getOrderedCouple(couple);
  const roleOf = (person: Person) =>
    person === couple.groom ? "Mempelai Pria" : "Mempelai Wanita";

  return (
    <section id="mempelai" className="overflow-hidden px-4 py-20 sm:px-6">
      <OrnateTitle
        title="Mempelai"
        subtitle="Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami."
      />
      <PersonCard person={first} role={roleOf(first)} />
      <Reveal
        className="flex items-center justify-center gap-3 py-10"
        aria-hidden="true"
      >
        <ScrollFlourish className="w-20 text-gold" />
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-gold/70 text-gold">
          <Heart className="size-6 fill-current" />
        </span>
        <ScrollFlourish className="w-20 -scale-x-100 text-gold" />
      </Reveal>
      <PersonCard person={second} role={roleOf(second)} />
    </section>
  );
}
