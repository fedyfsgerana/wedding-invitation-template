import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

export function LoveStorySection() {
    const { loveStory } = weddingData;
    if (loveStory.length === 0) return null;

    return (
        <section id="kisah" className="px-6 py-20 sm:py-28">
            <SectionTitle eyebrow="Love Story" title="Our Love Story" />
            <ol className="relative mx-auto max-w-4xl">
                <span className="absolute top-0 bottom-0 left-4 w-px bg-border md:left-1/2" aria-hidden="true" />
                {loveStory.map((item, index) => {
                    const onRight = index % 2 === 1;
                    return (
                        <li
                            key={`${item.date}-${index}`}
                            className="relative mb-12 pl-12 last:mb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
                        >
                            <span
                                className="absolute top-8 left-4 flex size-3.5 -translate-x-1/2 items-center justify-center rounded-full border border-ornament bg-background md:left-1/2"
                                aria-hidden="true"
                            >
                                <span className="size-1.5 rounded-full bg-highlight" />
                            </span>
                            <Reveal className={onRight ? "md:col-start-2" : "md:col-start-1 md:text-right"}>
                                <article className="overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-sm">
                                    {item.photo && (
                                        <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-sand">
                                            <Image
                                                src={item.photo}
                                                alt={item.title ?? item.date}
                                                fill
                                                sizes="(min-width: 768px) 24rem, 100vw"
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className="px-3 pt-4 pb-3">
                                        <p className="font-script text-3xl leading-none text-highlight">{item.date}</p>
                                        {item.title && (
                                            <h3 className="mt-2 font-serif text-xl font-medium tracking-widest uppercase">{item.title}</h3>
                                        )}
                                        <p className="mt-2 text-sm leading-relaxed text-muted">{item.story}</p>
                                    </div>
                                </article>
                            </Reveal>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
