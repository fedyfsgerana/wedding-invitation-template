import { getCoupleTitle } from "@/lib/couple";
import { formatDate, guestLink } from "@/lib/format";
import { weddingData } from "@/lib/weddingData";

export function invitationMessage(guestName: string, slug: string) {
    const { couple, events, site } = weddingData;
    const coupleTitle = getCoupleTitle(couple);
    const firstEvent = events[0];

    return [
        "Kepada Yth.",
        `Bapak/Ibu/Saudara/i *${guestName}*`,
        "",
        "Tanpa mengurangi rasa hormat, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami:",
        "",
        `*${coupleTitle}*`,
        firstEvent ? formatDate(firstEvent.start, site.timezoneLabel) : "",
        "",
        "Informasi lengkap acara, konfirmasi kehadiran, dan ucapan dapat dibuka melalui undangan berikut:",
        guestLink(slug),
        "",
        "Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
        "",
        "Terima kasih.",
        "Kami yang berbahagia,",
        coupleTitle,
    ].join("\n");
}

export function whatsappShareUrl(guestName: string, slug: string) {
    return `https://wa.me/?text=${encodeURIComponent(invitationMessage(guestName, slug))}`;
}
