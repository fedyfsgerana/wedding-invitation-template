import { CalendarPlus, Clock, MapPin, Navigation } from "lucide-react";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getCoupleTitle } from "@/lib/couple";
import { formatTimeRange, getTimeZone, googleCalendarUrl } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

function getDateParts(iso: string, timezoneLabel: string) {
    const parts = new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: getTimeZone(timezoneLabel),
    }).formatToParts(new Date(iso));
    const valueOf = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
    return {
        weekday: valueOf("weekday"),
        day: valueOf("day"),
        monthYear: `${valueOf("month")} ${valueOf("year")}`,
    };
}

const outlineButton =
    "inline-flex items-center gap-1.5 rounded-full border border-accent px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition hover:bg-accent hover:text-accent-foreground";

export function EventsSection() {
    const { events, site, couple } = weddingData;
    const coupleTitle = getCoupleTitle(couple);

    return (
        <section id="acara" className="bg-sand px-6 py-20 sm:py-28">
            <SectionTitle
                eyebrow="Save the Date"
                title="Rangkaian acara"
                subtitle="Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir."
            />
            <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
                {events.map((event, index) => {
                    const date = getDateParts(event.start, site.timezoneLabel);
                    return (
                        <Reveal key={event.id} delay={index * 0.1}>
                            <article className="relative h-full rounded-3xl bg-surface p-6 text-center shadow-sm sm:p-8">
                                <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-ornament/40" aria-hidden="true" />
                                <div className="relative">
                                    <h3 className="font-script text-5xl leading-tight text-accent">{event.title}</h3>
                                    <Ornament className="mx-auto mt-2 w-32 text-ornament" />

                                    <div className="mt-6 flex items-center justify-center gap-4">
                                        <span className="w-24 border-y border-border py-1.5 text-[11px] tracking-[0.2em] uppercase">
                                            {date.weekday}
                                        </span>
                                        <span className="font-serif text-6xl leading-none font-medium text-highlight tabular-nums">{date.day}</span>
                                        <span className="w-24 border-y border-border py-1.5 text-[11px] tracking-[0.2em] uppercase">
                                            {date.monthYear}
                                        </span>
                                    </div>

                                    <p className="mt-6 inline-flex items-center gap-2 text-sm">
                                        <Clock className="size-4 text-highlight" aria-hidden="true" />
                                        {formatTimeRange(event.start, event.end, site.timezoneLabel)}
                                    </p>

                                    <div className="mt-5">
                                        <MapPin className="mx-auto size-5 text-highlight" aria-hidden="true" />
                                        <p className="mt-2 font-serif text-xl font-medium">{event.venue}</p>
                                        <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-muted">{event.address}</p>
                                    </div>

                                    <iframe
                                        src={event.mapEmbedUrl}
                                        title={`Peta lokasi ${event.title}`}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="mt-6 aspect-video w-full rounded-2xl border border-border"
                                    />

                                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                                        <a
                                            href={event.mapsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-accent-foreground uppercase transition hover:opacity-90"
                                        >
                                            <MapPin className="size-3.5" aria-hidden="true" />
                                            Maps
                                        </a>
                                        <a href={event.wazeUrl} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                                            <Navigation className="size-3.5" aria-hidden="true" />
                                            Waze
                                        </a>
                                        <a
                                            href={googleCalendarUrl(event, coupleTitle)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={outlineButton}
                                        >
                                            <CalendarPlus className="size-3.5" aria-hidden="true" />
                                            Kalender
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
