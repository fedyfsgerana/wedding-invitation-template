import { CalendarDays, Gem, Heart } from "lucide-react";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { OrnateTitle } from "@/components/ui/Filigree";
import { RumahGadang } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { weddingData } from "@/lib/weddingData";

const milestoneIcons = [Heart, Gem, CalendarDays, Heart];

export function LoveStorySection() {
    const { loveStory } = weddingData;
    if (loveStory.length === 0) return null;

    return (
        <section id="kisah" className="px-4 py-20 sm:px-6 sm:py-24">
            <Reveal>
                <RumahGadang className="mx-auto mb-5 w-24 text-gold" />
            </Reveal>
            <OrnateTitle title="Our Love Story" />
            <ol className="relative mx-auto grid max-w-5xl gap-10 lg:grid-cols-4 lg:gap-0">
                <span className="absolute top-0 bottom-0 left-5.5 w-px bg-gold/50 lg:hidden" aria-hidden="true" />
                {loveStory.map((item, index) => {
                    const Icon = milestoneIcons[index % milestoneIcons.length];
                    return (
                        <li
                            key={`${item.date}-${index}`}
                            className="relative pl-16 lg:border-l lg:border-gold/40 lg:px-6 lg:text-center lg:first:border-l-0"
                        >
                            <Reveal delay={index * 0.1}>
                                <span className="absolute top-0 left-0 flex size-11 items-center justify-center rounded-full border border-gold bg-maroon-dark text-gold shadow-md shadow-black/30 lg:static lg:mx-auto">
                                    <Icon className="size-5" aria-hidden="true" />
                                </span>
                                {item.photo && (
                                    <ArchFrame
                                        src={item.photo}
                                        alt={item.title ?? item.date}
                                        sizes="(min-width: 1024px) 12rem, 60vw"
                                        crown={false}
                                        aspectClassName="aspect-4/5"
                                        className="mt-5 w-40 lg:mx-auto"
                                    />
                                )}
                                {item.title && (
                                    <h3 className="mt-1 font-serif text-xl font-bold tracking-wide text-gold lg:mt-4">{item.title}</h3>
                                )}
                                <p className={`font-serif text-lg font-semibold ${item.title ? "" : "mt-1 text-gold lg:mt-4"}`}>
                                    {item.date}
                                </p>
                                <p className="mt-2 text-base leading-relaxed text-muted">{item.story}</p>
                            </Reveal>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
