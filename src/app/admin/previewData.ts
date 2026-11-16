import type { Guest, Wish } from "@/types";

export const previewGuests: Guest[] = [
    { id: "preview-1", name: "Budi Santoso", slug: "budi-santoso", quota: 2, sent: true, createdAt: "2026-11-01T09:00:00.000Z" },
    { id: "preview-2", name: "Siti Rahma", slug: "siti-rahma", quota: 2, sent: true, createdAt: "2026-11-01T09:05:00.000Z" },
    { id: "preview-3", name: "Andi Pratama", slug: "andi-pratama", quota: 1, sent: true, createdAt: "2026-11-02T10:00:00.000Z" },
    { id: "preview-4", name: "Keluarga Wijaya", slug: "keluarga-wijaya", quota: 4, sent: false, createdAt: "2026-11-03T08:30:00.000Z" },
    { id: "preview-5", name: "Dewi Lestari", slug: "dewi-lestari", quota: 2, sent: false, createdAt: "2026-11-04T14:00:00.000Z" },
];

export const previewWishes: Wish[] = [
    {
        id: "preview-wish-1",
        name: "Budi Santoso",
        message: "Selamat menempuh hidup baru, semoga menjadi keluarga yang sakinah, mawaddah, warahmah.",
        attendance: "hadir",
        guestCount: 2,
        timestamp: "2026-11-10T12:00:00.000Z",
    },
    {
        id: "preview-wish-2",
        name: "Siti Rahma",
        message: "Bahagia selalu untuk kalian berdua!",
        attendance: "hadir",
        guestCount: 1,
        timestamp: "2026-11-11T08:15:00.000Z",
    },
    {
        id: "preview-wish-3",
        name: "Andi Pratama",
        message: "Mohon maaf belum bisa hadir. Doa terbaik dari jauh.",
        attendance: "tidak_hadir",
        guestCount: 0,
        timestamp: "2026-11-12T19:40:00.000Z",
    },
];
