import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { weddingData } from "@/lib/weddingData";

export function AgendaSection() {
    const { agenda, site } = weddingData;
    if (agenda.length === 0) return null;

    return (
        <section id="agenda" className="bg-accent-soft/40 px-6 py-20">
            <SectionTitle eyebrow="Rangkaian acara" title="Agenda" />
            <Reveal className="mx-auto max-w-md rounded-3xl border border-border bg-surface p-6 shadow-sm">
                <ol className="divide-y divide-border">
                    {agenda.map((item, index) => (
                        <li key={`${item.time}-${index}`} className="flex gap-5 py-4 first:pt-0 last:pb-0">
                            <p className="w-16 shrink-0 font-serif text-xl font-semibold text-accent tabular-nums">
                                {item.time}
                                <span className="block font-sans text-[10px] font-medium tracking-widest text-muted">
                                    {site.timezoneLabel}
                                </span>
                            </p>
                            <div>
                                <h3 className="font-semibold">{item.title}</h3>
                                {item.description && <p className="mt-0.5 text-sm text-muted">{item.description}</p>}
                            </div>
                        </li>
                    ))}
                </ol>
            </Reveal>
        </section>
    );
}
