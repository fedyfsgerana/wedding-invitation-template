import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

export function LoveStorySection() {
    const { loveStory } = weddingData;
    if (loveStory.length === 0) return null;

    return (
        <section id="kisah" className="border-t border-border px-6 py-24 sm:px-10 sm:py-32">
            <SectionTitle index="03" eyebrow="Love Story" title="Perjalanan kami" />
            <ol className="mx-auto max-w-5xl">
                {loveStory.map((item, index) => {
                    const reversed = index % 2 === 1;
                    const hasPhoto = Boolean(item.photo);
                    return (
                        <li key={`${item.title}-${index}`} className="border-t border-border py-12 first:border-t-0 first:pt-0 last:pb-0">
                            <Reveal className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
                                {item.photo && (
                                    <div
                                        className={`relative aspect-4/3 overflow-hidden rounded-sm bg-accent-soft ${reversed ? "md:order-2" : ""}`}
                                    >
                                        <Image
                                            src={item.photo}
                                            alt={item.title}
                                            fill
                                            sizes="(min-width: 768px) 30rem, 100vw"
                                            className="object-cover grayscale transition duration-700 hover:grayscale-0"
                                        />
                                    </div>
                                )}
                                <div className={hasPhoto ? "" : "md:col-span-2 md:mx-auto md:max-w-xl md:text-center"}>
                                    <div className={`flex items-baseline gap-4 ${hasPhoto ? "" : "md:justify-center"}`}>
                                        <span className="font-serif text-6xl leading-none text-muted/40 tabular-nums">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <span className="text-[11px] tracking-[0.35em] text-muted uppercase">{item.date}</span>
                                    </div>
                                    <h3 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">{item.title}</h3>
                                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{item.story}</p>
                                </div>
                            </Reveal>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
