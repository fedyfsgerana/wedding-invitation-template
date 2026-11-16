import type { WeddingData } from "@/types";

export const weddingData: WeddingData = {
    site: {
        title: "Pria & Wanita Wedding",
        description: "Dengan penuh rasa syukur, kami mengundang Anda untuk menjadi saksi momen bahagia kami.",
        initials: "P&W",
        timezoneLabel: "WIB",
        music: "/audio/music.mp3",
        coverImage: "/images/cover.jpg",
    },
    couple: {
        order: "groom-first",
        groom: {
            nickname: "Pria",
            fullName: "Nama Lengkap Mempelai Pria",
            childOrder: "Putra pertama dari",
            father: "Bapak Nama Ayah",
            mother: "Ibu Nama Ibu",
            instagram: "username_pria",
            photo: "/images/groom.jpg",
        },
        bride: {
            nickname: "Wanita",
            fullName: "Nama Lengkap Mempelai Wanita",
            childOrder: "Putri kedua dari",
            father: "Bapak Nama Ayah",
            mother: "Ibu Nama Ibu",
            instagram: "username_wanita",
            photo: "/images/bride.jpg",
        },
    },
    quote: {
        text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
        source: "QS. Ar-Rum: 21",
    },
    loveStory: [
        {
            title: "Pertama Bertemu",
            date: "2021",
            story: "Ceritakan singkat bagaimana kalian pertama kali bertemu.",
            photo: "/images/story-1.jpg",
        },
        {
            title: "Mulai Dekat",
            date: "2022",
            story: "Ceritakan singkat momen saat kalian mulai dekat.",
            photo: "/images/story-2.jpg",
        },
        {
            title: "Lamaran",
            date: "Januari 2027",
            story: "Ceritakan singkat momen lamaran.",
            photo: "/images/story-3.jpg",
        },
        {
            title: "Menuju Halal",
            date: "12 Juni 2027",
            story: "Hari yang kami nantikan untuk mengikat janji suci.",
        },
    ],
    events: [
        {
            id: "akad",
            title: "Akad Nikah",
            start: "2027-06-12T08:00:00+07:00",
            end: "2027-06-12T10:00:00+07:00",
            venue: "Nama Masjid atau Gedung",
            address: "Alamat lengkap lokasi akad",
            mapsUrl: "https://maps.google.com/?q=Monas+Jakarta",
            wazeUrl: "https://waze.com/ul?q=Monas%20Jakarta",
            mapEmbedUrl: "https://maps.google.com/maps?q=Monas+Jakarta&output=embed",
        },
        {
            id: "resepsi",
            title: "Resepsi",
            start: "2027-06-12T11:00:00+07:00",
            end: "2027-06-12T14:00:00+07:00",
            venue: "Nama Gedung Resepsi",
            address: "Alamat lengkap lokasi resepsi",
            mapsUrl: "https://maps.google.com/?q=Monas+Jakarta",
            wazeUrl: "https://waze.com/ul?q=Monas%20Jakarta",
            mapEmbedUrl: "https://maps.google.com/maps?q=Monas+Jakarta&output=embed",
        },
    ],
    agenda: [
        { time: "08.00", title: "Akad Nikah", description: "Ijab kabul bersama keluarga inti" },
        { time: "11.00", title: "Penyambutan Tamu" },
        { time: "11.30", title: "Prosesi Adat", description: "Rangkaian adat kedua keluarga" },
        { time: "12.00", title: "Ramah Tamah dan Foto Bersama" },
    ],
    gallery: Array.from({ length: 6 }, (_, index) => ({
        src: `/images/gallery-${index + 1}.jpg`,
        alt: `Foto pasangan ${index + 1}`,
    })),
    gift: {
        accounts: [
            { bank: "BCA", number: "1234567890", holder: "Nama Mempelai Pria" },
            { bank: "Mandiri", number: "0987654321", holder: "Nama Mempelai Wanita" },
        ],
        shippingAddress: {
            recipient: "Nama Penerima",
            address: "Alamat pengiriman kado",
        },
    },
};
