import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

export function LoveStorySection() {
    const { loveStory } = weddingData;
    if (loveStory.length === 0) return null;

    return (
        <section id="kisah" className="bg-accent-soft/40 px-6 py-20">
            <SectionTitle eyebrow="Perjalanan kami" title="Love Story" />
            <ol className="relative mx-auto max-w-xl border-l border-accent/40 pl-8">
                {loveStory.map((item, index) => (
                    <li key={`${item.title}-${index}`} className="relative pb-10 last:pb-0">
                        <span
                            className="absolute top-1.5 left-[-2.4rem] flex size-4 items-center justify-center rounded-full border-2 border-accent bg-background"
                            aria-hidden="true"
                        >
                            <span className="size-1.5 rounded-full bg-accent" />
                        </span>
                        <Reveal delay={index * 0.08}>
                            <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
                                {item.photo && (
                                    <div className="relative aspect-4/3 w-full">
                                        <Image src={item.photo} alt={item.title} fill sizes="(min-width: 640px) 36rem, 100vw" className="object-cover" />
                                    </div>
                                )}
                                <div className="p-5">
                                    <p className="text-xs font-semibold tracking-widest text-accent uppercase">{item.date}</p>
                                    <h3 className="mt-1 font-serif text-2xl font-semibold">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.story}</p>
                                </div>
                            </article>
                        </Reveal>
                    </li>
                ))}
            </ol>
        </section>
    );
}
