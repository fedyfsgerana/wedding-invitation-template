import { CalendarDays, CalendarPlus, Clock, MapPin, Navigation } from "lucide-react";
import { GoldPlate, NotchedPanel, OrnateTitle, ScrollFlourish } from "@/components/ui/Filigree";
import { Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { getCoupleTitle } from "@/lib/couple";
import { formatDate, formatTimeRange, googleCalendarUrl } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

const outlineButton =
    "inline-flex items-center gap-1.5 rounded-full border border-gold/80 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-gold uppercase transition hover:bg-gold hover:text-maroon-dark";

export function EventsSection() {
    const { events, site, couple } = weddingData;
    const coupleTitle = getCoupleTitle(couple);
    const isOdd = events.length % 2 === 1;

    return (
        <section id="acara" className="px-4 py-20 sm:px-6 sm:py-24">
            <OrnateTitle
                title="Akad Nikah &amp; Resepsi"
                icon={<CalendarDays className="size-5 shrink-0" aria-hidden="true" />}
                subtitle="Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir."
            />
            <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
                {events.map((event, index) => {
                    const centered = isOdd && index === events.length - 1 && events.length > 1;
                    return (
                        <Reveal
                            key={event.id}
                            delay={(index % 2) * 0.1}
                            className={centered ? "md:col-span-2 md:mx-auto md:w-full md:max-w-md" : undefined}
                        >
                            <NotchedPanel
                                className="h-full shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
                                contentClassName="px-5 py-8 text-center sm:px-7"
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <ScrollFlourish className="w-8 shrink-0 text-gold" />
                                    <h3 className="font-serif text-2xl font-bold tracking-[0.15em] text-gold uppercase">
                                        {event.title}
                                    </h3>
                                    <ScrollFlourish className="w-8 shrink-0 -scale-x-100 text-gold" />
                                </div>
                                <p className="mt-3 text-lg font-semibold">{formatDate(event.start, site.timezoneLabel)}</p>
                                <p className="mt-1 inline-flex items-center gap-1.5 text-base">
                                    <Clock className="size-4 text-gold" aria-hidden="true" />
                                    Pukul {formatTimeRange(event.start, event.end, site.timezoneLabel)}
                                </p>
                                <Ornament className="mx-auto mt-4 w-40 text-gold" />
                                <p className="mt-4 font-serif text-lg font-semibold">{event.venue}</p>
                                <p className="mx-auto mt-1 flex max-w-xs items-start justify-center gap-1.5 text-sm leading-relaxed text-muted">
                                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                                    {event.address}
                                </p>
                                <div className="mt-5 border border-gold/60 p-1">
                                    <iframe
                                        src={event.mapEmbedUrl}
                                        title={`Peta lokasi ${event.title}`}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="aspect-video w-full"
                                    />
                                </div>
                                <a
                                    href={event.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-6 inline-block transition hover:brightness-110"
                                >
                                    <GoldPlate>
                                        <MapPin className="size-4" aria-hidden="true" />
                                        Buka Maps
                                    </GoldPlate>
                                </a>
                                <div className="mt-4 flex flex-wrap justify-center gap-2">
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
                            </NotchedPanel>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
