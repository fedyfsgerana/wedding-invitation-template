import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

export function AgendaSection() {
    const { agenda, site } = weddingData;
    if (agenda.length === 0) return null;

    return (
        <section id="agenda" className="px-6 py-20 sm:py-28">
            <SectionTitle eyebrow="Rundown" title="Susunan acara" />
            <Reveal className="relative mx-auto max-w-lg rounded-3xl bg-surface p-6 shadow-sm sm:p-10">
                <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-ornament/40" aria-hidden="true" />
                <ol className="relative space-y-5">
                    {agenda.map((item, index) => (
                        <li key={`${item.time}-${index}`} className="group flex items-start gap-4 sm:gap-5">
                            <div className="w-16 shrink-0 text-right sm:w-20">
                                <p className="font-serif text-2xl leading-none font-medium text-highlight tabular-nums">{item.time}</p>
                                <p className="mt-1 text-[10px] tracking-[0.2em] text-muted uppercase">{site.timezoneLabel}</p>
                            </div>
                            <span
                                className="mt-1.5 size-2.5 shrink-0 rounded-full border border-ornament bg-background"
                                aria-hidden="true"
                            />
                            <div className="flex-1 border-b border-dashed border-border pb-5 group-last:border-0 group-last:pb-0">
                                <h3 className="font-serif text-xl font-medium">{item.title}</h3>
                                {item.description && <p className="mt-1 text-sm text-muted">{item.description}</p>}
                            </div>
                        </li>
                    ))}
                </ol>
            </Reveal>
        </section>
    );
}
