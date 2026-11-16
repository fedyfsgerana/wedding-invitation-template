import { CalendarDays, CalendarPlus, Clock, MapPin, Navigation } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getCoupleTitle } from "@/lib/couple";
import { formatDate, formatTimeRange, googleCalendarUrl } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

const linkClass =
    "inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-accent px-3 py-2 text-xs font-semibold text-accent transition hover:bg-accent hover:text-accent-foreground";

export function EventsSection() {
    const { events, site, couple } = weddingData;
    const coupleTitle = getCoupleTitle(couple);

    return (
        <section id="acara" className="px-6 py-20">
            <SectionTitle
                eyebrow="Save the date"
                title="Detail Acara"
                subtitle="Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir."
            />
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                {events.map((event, index) => (
                    <Reveal key={event.id} delay={index * 0.1}>
                        <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
                            <div className="p-6 text-center">
                                <h3 className="font-serif text-3xl font-semibold text-accent">{event.title}</h3>
                                <div className="mt-5 space-y-2.5 text-sm">
                                    <p className="flex items-center justify-center gap-2">
                                        <CalendarDays className="size-4 text-accent" aria-hidden="true" />
                                        {formatDate(event.start, site.timezoneLabel)}
                                    </p>
                                    <p className="flex items-center justify-center gap-2">
                                        <Clock className="size-4 text-accent" aria-hidden="true" />
                                        {formatTimeRange(event.start, event.end, site.timezoneLabel)}
                                    </p>
                                </div>
                                <div className="mt-5 border-t border-border pt-5">
                                    <p className="font-semibold">{event.venue}</p>
                                    <p className="mt-1 text-sm leading-relaxed text-muted">{event.address}</p>
                                </div>
                            </div>
                            <iframe
                                src={event.mapEmbedUrl}
                                title={`Peta lokasi ${event.title}`}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="aspect-video w-full border-y border-border"
                            />
                            <div className="mt-auto flex gap-2 p-4">
                                <a href={event.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                    <MapPin className="size-3.5" aria-hidden="true" />
                                    Maps
                                </a>
                                <a href={event.wazeUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                    <Navigation className="size-3.5" aria-hidden="true" />
                                    Waze
                                </a>
                                <a
                                    href={googleCalendarUrl(event, coupleTitle)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={linkClass}
                                >
                                    <CalendarPlus className="size-3.5" aria-hidden="true" />
                                    Kalender
                                </a>
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
