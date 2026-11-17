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
    const lastIndex = loveStory.length - 1;

    return (
        <section id="kisah" className="px-6 py-20 sm:px-8 sm:py-24">
            <Reveal>
                <RumahGadang className="mx-auto mb-5 w-24 text-gold" />
            </Reveal>
            <OrnateTitle title="Our Love Story" />
            <ol className="mx-auto max-w-5xl lg:grid lg:grid-cols-4">
                {loveStory.map((item, index) => {
                    const Icon = milestoneIcons[index % milestoneIcons.length];
                    const isLast = index === lastIndex;
                    return (
                        <li
                            key={`${item.date}-${index}`}
                            className="grid grid-cols-[2.75rem_1fr] gap-x-4 lg:block lg:border-l lg:border-gold/40 lg:px-6 lg:text-center lg:first:border-l-0"
                        >
                            <div className="flex flex-col items-center">
                                <span className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-gold bg-maroon-dark text-gold shadow-md shadow-black/30">
                                    <Icon className="size-5" aria-hidden="true" />
                                </span>
                                {!isLast && <span className="w-px flex-1 bg-gold/50 lg:hidden" aria-hidden="true" />}
                            </div>

                            <Reveal delay={index * 0.1} className={`min-w-0 pt-1.5 ${isLast ? "" : "pb-10"} lg:pt-0 lg:pb-0`}>
                                {item.photo && (
                                    <ArchFrame
                                        src={item.photo}
                                        alt={item.title ?? item.date}
                                        sizes="(min-width: 1024px) 12rem, 60vw"
                                        crown={false}
                                        aspectClassName="aspect-4/5"
                                        className="mt-2 mb-4 w-40 lg:mx-auto lg:mt-5"
                                    />
                                )}
                                {item.title && (
                                    <h3 className="font-serif text-xl font-bold tracking-wide text-gold lg:mt-4">{item.title}</h3>
                                )}
                                <p className={`font-serif text-lg font-semibold ${item.title ? "" : "text-gold lg:mt-4"}`}>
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
