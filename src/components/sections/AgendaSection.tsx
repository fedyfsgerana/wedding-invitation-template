import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

export function AgendaSection() {
    const { agenda, site } = weddingData;
    if (agenda.length === 0) return null;

    return (
        <section id="agenda" className="px-6 py-24 sm:px-10 sm:py-32">
            <SectionTitle index="05" eyebrow="Rundown" title="Susunan acara" />
            <Reveal className="mx-auto max-w-3xl">
                <ol className="border-t border-foreground">
                    {agenda.map((item, index) => (
                        <li
                            key={`${item.time}-${index}`}
                            className="grid grid-cols-[5.5rem_1fr] gap-6 border-b border-border py-6 sm:grid-cols-[8rem_1fr]"
                        >
                            <p className="font-serif text-3xl leading-none tabular-nums sm:text-4xl">{item.time}</p>
                            <div>
                                <h3 className="text-base font-medium sm:text-lg">{item.title}</h3>
                                {item.description && <p className="mt-1 text-sm text-muted">{item.description}</p>}
                            </div>
                        </li>
                    ))}
                </ol>
                <p className="mt-4 text-right text-[11px] tracking-[0.35em] text-muted uppercase">
                    Waktu dalam {site.timezoneLabel}
                </p>
            </Reveal>
        </section>
    );
}
