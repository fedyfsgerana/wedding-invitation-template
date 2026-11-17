import type { WeddingData } from "@/types";

const galleryCount = 12;

const villaKukuAmeh = {
    venue: "Villa Kuku Ameh Kubang Bungkuak",
    address: "Kec. Situjuah Limo Nagari",
    mapsUrl: "https://maps.app.goo.gl/HJY2LLgDYFqazZXT7",
    wazeUrl:
        "https://waze.com/ul?q=Villa%20Kuku%20Ameh%2C%20Situjuah%20Batua%2C%20Situjuah%20Limo%20Nagari%2C%20Lima%20Puluh%20Kota&navigate=yes",
    mapEmbedUrl:
        "https://maps.google.com/maps?q=Villa+Kuku+Ameh,+Situjuah+Batua,+Kec.+Situjuah+Limo+Nagari,+Kabupaten+Lima+Puluh+Kota,+Sumatera+Barat&z=15&output=embed",
};

const kediamanMempelaiPria = {
    venue: "Kediaman Mempelai Pria",
    address: "Tampung Kodok, Balai Panjang, Lareh Sago Halaban",
    mapsUrl: "https://maps.app.goo.gl/X7hioB18sjSmjRJo6",
    wazeUrl: "https://waze.com/ul?ll=-0.2435497,100.7419426&navigate=yes",
    mapEmbedUrl: "https://maps.google.com/maps?q=-0.2435497,100.7419426&z=15&output=embed",
};

export const musicCredit: { title: string; artist: string } | null = {
    title: "Tentang Dia",
    artist: "Melly Goeslaw feat. Evan Sanders",
};

export const weddingData: WeddingData = {
    site: {
        title: "Putra & Nova Wedding",
        description:
            "Dengan mengucapkan rasa syukur dan memohon ridho Allah SWT, kami bermaksud mengundang ke acara pernikahan kami.",
        initials: "P&N",
        timezoneLabel: "WIB",
        music: "/audio/tentang-dia.mp3",
        musicStartSeconds: 32,
        coverImage: "/images/cover.jpg",
        heroImage: "/images/hero.jpg",
        coverGreeting: "Dear",
        coverButtonLabel: "Open Invitation",
        openingGreeting: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
        closingGreeting: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
        heroLocation: "Villa Kuku Ameh Kubang Bungkuak, Kec. Situjuah Limo Nagari",
    },
    couple: {
        order: "groom-first",
        groom: {
            nickname: "Putra",
            fullName: "Asep Putra Fahlevi, S.E.",
            childOrder: "Putra kedua dari",
            father: "Alm. Bapak Rauzen",
            mother: "Ibu Yurtati",
            instagram: "asepputrafahlevi",
            photo: "/images/groom.jpg",
        },
        bride: {
            nickname: "Nova",
            fullName: "Nova Oktavia, A.Md. Farm.",
            childOrder: "Putri keempat dari",
            father: "Bapak Erdizal",
            mother: "Ibu Yundrawati, S.Pd.SD",
            instagram: "nova.octt",
            photo: "/images/bride.jpg",
        },
    },
    quote: {
        text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
        source: "QS. Ar-Rum: 21",
    },
    loveStory: [
        {
            date: "Agustus 2025",
            story: "Kami adalah dua orang asing yang belum pernah saling bertemu.",
        },
        {
            title: "Pertemuan Pertama",
            date: "Oktober 2025",
            story:
                "Sebuah pertemuan yang mengubah doa menjadi nyata. Untuk pertama kalinya, kami saling bertatap muka dan semakin yakin bahwa ada kisah indah yang sedang Allah tuliskan untuk kami.",
        },
        {
            title: "Pertemuan Kedua",
            date: "Maret 2026",
            story:
                "Dengan penuh keyakinan, disaksikan keluarga tercinta, kami memutuskan untuk mengikat komitmen melalui sebuah lamaran dan saling menyematkan cincin sebagai tanda kesungguhan untuk melangkah menuju masa depan bersama. Meski jarak kembali memisahkan, hati kami telah memilih tujuan yang sama.",
        },
        {
            title: "Pertemuan Ketiga",
            date: "Desember 2026",
            story:
                "Menjadi akhir dari penantian dan awal dari perjalanan baru. Pada pertemuan ketiga ini, Allah menyempurnakan perjalanan kami dalam ikatan suci pernikahan. Bukan lagi dua insan yang dipisahkan jarak, melainkan dua hati yang kini dipersatukan untuk berjalan bersama.",
        },
    ],
    events: [
        {
            id: "akad",
            title: "Akad Nikah",
            start: "2026-12-10T09:00:00+07:00",
            ...villaKukuAmeh,
        },
        {
            id: "resepsi",
            title: "Resepsi",
            start: "2026-12-10T11:00:00+07:00",
            ...villaKukuAmeh,
        },
        {
            id: "resepsi-2",
            title: "Resepsi (2)",
            start: "2026-12-13T11:00:00+07:00",
            ...kediamanMempelaiPria,
        },
    ],
    agenda: [],
    gallery: Array.from({ length: galleryCount }, (_, index) => ({
        src: `/images/gallery-${index + 1}.jpg`,
        alt: `Foto Putra dan Nova ${index + 1}`,
    })),
    gift: {
        accounts: [
            { bank: "BSI", number: "7231804627", holder: "Nova Oktavia" },
            { bank: "Mandiri", number: "1110022597328", holder: "Asep Putra Fahlevi" },
        ],
    },
};
