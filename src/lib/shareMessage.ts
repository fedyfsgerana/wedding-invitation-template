import { getCoupleTitle } from "@/lib/couple";
import { formatDate, formatTimeRange, guestLink } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

function eventLines() {
    const { events, site } = weddingData;
    return events
        .map((event) =>
            [
                `🗓️ *${event.title}*`,
                formatDate(event.start, site.timezoneLabel),
                `Pukul ${formatTimeRange(event.start, event.end, site.timezoneLabel)}`,
                `📍 ${event.venue}`,
            ].join("\n"),
        )
        .join("\n\n");
}

export function invitationMessage(guestName: string, slug: string) {
    const { site, couple } = weddingData;
    const coupleTitle = getCoupleTitle(couple);
    const opening = site.openingGreeting ?? "Assalamu'alaikum Warahmatullahi Wabarakatuh";
    const closing = site.closingGreeting ?? "Wassalamu'alaikum Warahmatullahi Wabarakatuh";

    return [
        opening,
        "",
        "Kepada Yth.",
        "Bapak/Ibu/Saudara/i",
        `*${guestName}*`,
        "",
        "Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami:",
        "",
        `*${coupleTitle}*`,
        "",
        eventLines(),
        "",
        "Info lengkap acara, lokasi, dan konfirmasi kehadiran dapat dilihat melalui undangan digital berikut:",
        guestLink(slug),
        "",
        "Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
        "",
        "Mohon maaf, undangan ini hanya kami sampaikan melalui pesan ini.",
        "",
        closing,
        "",
        "Kami yang berbahagia,",
        `*${coupleTitle}*`,
    ].join("\n");
}

export function whatsappShareUrl(guestName: string, slug: string) {
    return `https://wa.me/?text=${encodeURIComponent(invitationMessage(guestName, slug))}`;
}
