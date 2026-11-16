import { NextResponse, type NextRequest } from "next/server";
import { MAX_WISH_LENGTH } from "@/lib/limits";
import { getClientIp, rateLimit, rateLimits } from "@/lib/rateLimit";
import { addWish, findGuestBySlug, getWishes } from "@/lib/sheets";
import type { Attendance, Wish } from "@/types";

const attendanceValues: Attendance[] = ["hadir", "tidak_hadir", "ragu"];

function errorResponse(message: string, status: number, headers?: HeadersInit) {
    return NextResponse.json({ error: message }, { status, headers });
}

function toPublicWish({ id, name, message, attendance, timestamp }: Wish) {
    return { id, name, message, attendance, timestamp };
}

export async function GET() {
    try {
        const wishes = await getWishes();
        return NextResponse.json({ wishes: wishes.map(toPublicWish) });
    } catch {
        return errorResponse("Gagal memuat ucapan", 500);
    }
}

export async function POST(request: NextRequest) {
    const ip = getClientIp(request.headers);
    const { limit, windowMs } = rateLimits.wish;
    const limited = rateLimit(`wish:${ip}`, limit, windowMs);
    if (!limited.allowed) {
        return errorResponse("Terlalu banyak kiriman. Coba lagi nanti.", 429, {
            "Retry-After": String(limited.retryAfterSeconds),
        });
    }

    let body: Record<string, unknown>;
    try {
        body = (await request.json()) ?? {};
    } catch {
        return errorResponse("Data tidak valid", 400);
    }

    const { slug, message, attendance, guestCount } = body;
    if (typeof slug !== "string" || !slug.trim()) return errorResponse("Link undangan tidak valid", 400);
    if (typeof message !== "string" || !message.trim()) return errorResponse("Ucapan wajib diisi", 400);
    if (message.trim().length > MAX_WISH_LENGTH) {
        return errorResponse(`Ucapan maksimal ${MAX_WISH_LENGTH} karakter`, 400);
    }
    if (!attendanceValues.includes(attendance as Attendance)) {
        return errorResponse("Pilih status kehadiran", 400);
    }

    try {
        const guest = await findGuestBySlug(slug);
        if (!guest) return errorResponse("Nama tamu tidak terdaftar", 403);

        const wishes = await getWishes();
        if (wishes.some((wish) => wish.name === guest.name)) {
            return errorResponse("Anda sudah mengirim konfirmasi", 409);
        }

        const status = attendance as Attendance;
        const count = status === "tidak_hadir" ? 0 : Math.floor(Number(guestCount));
        if (status !== "tidak_hadir" && (!Number.isFinite(count) || count < 1 || count > guest.quota)) {
            return errorResponse(`Jumlah tamu 1 sampai ${guest.quota} orang`, 400);
        }

        const wish = await addWish({
            name: guest.name,
            message: message.trim(),
            attendance: status,
            guestCount: count,
        });
        return NextResponse.json({ wish: toPublicWish(wish) }, { status: 201 });
    } catch {
        return errorResponse("Gagal mengirim ucapan", 500);
    }
}
