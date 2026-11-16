import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getCoupleTitle } from "@/lib/couple";
import { formatDate, formatTimeRange, googleCalendarUrl } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

const linkClass =
    "group inline-flex items-center gap-1.5 rounded-full border border-foreground px-4 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase transition hover:bg-foreground hover:text-background";

export function EventsSection() {
    const { events, site, couple } = weddingData;
    const coupleTitle = getCoupleTitle(couple);

    return (
        <section id="acara" className="bg-accent-soft/60 px-6 py-24 sm:px-10 sm:py-32">
            <SectionTitle
                index="04"
                eyebrow="Acara"
                title="Waktu &amp; tempat"
                subtitle="Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir."
            />
            <div className="mx-auto max-w-5xl space-y-6">
                {events.map((event, index) => {
                    const links = [
                        { href: event.mapsUrl, label: "Google Maps" },
                        { href: event.wazeUrl, label: "Waze" },
                        { href: googleCalendarUrl(event, coupleTitle), label: "Kalender" },
                    ];
                    const details = [
                        { label: "Tanggal", value: formatDate(event.start, site.timezoneLabel) },
                        { label: "Waktu", value: formatTimeRange(event.start, event.end, site.timezoneLabel) },
                    ];
                    return (
                        <Reveal key={event.id} delay={index * 0.1}>
                            <article className="grid overflow-hidden rounded-sm border border-border bg-surface md:grid-cols-[1.1fr_1fr]">
                                <div className="flex flex-col p-6 sm:p-10">
                                    <p className="text-[11px] tracking-[0.35em] text-muted uppercase tabular-nums">
                                        {String(index + 1).padStart(2, "0")}
                                    </p>
                                    <h3 className="mt-4 font-serif text-5xl leading-none sm:text-6xl">{event.title}</h3>
                                    <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
                                        {details.map((detail) => (
                                            <div key={detail.label} className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
                                                <dt className="pt-0.5 text-[11px] tracking-[0.25em] text-muted uppercase">{detail.label}</dt>
                                                <dd>{detail.value}</dd>
                                            </div>
                                        ))}
                                        <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
                                            <dt className="pt-0.5 text-[11px] tracking-[0.25em] text-muted uppercase">Tempat</dt>
                                            <dd>
                                                <p className="font-medium">{event.venue}</p>
                                                <p className="mt-1 leading-relaxed text-muted">{event.address}</p>
                                            </dd>
                                        </div>
                                    </dl>
                                    <div className="mt-8 flex flex-wrap gap-2">
                                        {links.map((link) => (
                                            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                                {link.label}
                                                <ArrowUpRight
                                                    className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                    aria-hidden="true"
                                                />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                                <iframe
                                    src={event.mapEmbedUrl}
                                    title={`Peta lokasi ${event.title}`}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="h-full min-h-72 w-full border-t border-border grayscale md:border-t-0 md:border-l"
                                />
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
