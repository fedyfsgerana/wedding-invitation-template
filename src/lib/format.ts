import type { WeddingEvent } from "@/types";

const timeZones: Record<string, string> = {
    WIB: "Asia/Jakarta",
    WITA: "Asia/Makassar",
    WIT: "Asia/Jayapura",
};

const defaultEventDurationMs = 2 * 60 * 60 * 1000;

export function getTimeZone(label: string) {
    return timeZones[label] ?? "Asia/Jakarta";
}

export function formatDate(iso: string, timezoneLabel: string) {
    return new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: getTimeZone(timezoneLabel),
    }).format(new Date(iso));
}

export function formatShortDate(iso: string, timezoneLabel: string) {
    return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone: getTimeZone(timezoneLabel),
    })
        .format(new Date(iso))
        .replace(/\//g, ".");
}

export function formatTime(iso: string, timezoneLabel: string) {
    return new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: getTimeZone(timezoneLabel),
    }).format(new Date(iso));
}

export function formatTimeRange(start: string, end: string | undefined, timezoneLabel: string) {
    const startTime = formatTime(start, timezoneLabel);
    if (!end) return `${startTime} ${timezoneLabel} – Selesai`;
    return `${startTime} – ${formatTime(end, timezoneLabel)} ${timezoneLabel}`;
}

function toCalendarStamp(iso: string) {
    return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function resolveEventEnd(event: WeddingEvent) {
    if (event.end) return event.end;
    return new Date(new Date(event.start).getTime() + defaultEventDurationMs).toISOString();
}

export function googleCalendarUrl(event: WeddingEvent, coupleTitle: string) {
    const params = new URLSearchParams({
        action: "TEMPLATE",
        text: `${event.title} ${coupleTitle}`,
        dates: `${toCalendarStamp(event.start)}/${toCalendarStamp(resolveEventEnd(event))}`,
        details: `${event.title} ${coupleTitle}`,
        location: `${event.venue}, ${event.address}`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function getSiteOrigin() {
    if (typeof window !== "undefined") return window.location.origin;
    return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
}

export function guestLink(slug: string) {
    return `${getSiteOrigin()}/?to=${encodeURIComponent(slug)}`;
}
