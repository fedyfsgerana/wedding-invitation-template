import { NextResponse, type NextRequest } from "next/server";
import { MAX_WISH_LENGTH } from "@/lib/limits";
import { getClientIp, rateLimit, rateLimits } from "@/lib/rateLimit";
import {
  addWish,
  findGuestBySlug,
  getGuestWishStatus,
  getWishes,
  WishGuestCountError,
  WishLimitError,
} from "@/lib/sheets";
import type { Attendance, Wish } from "@/types";

const attendanceValues: Attendance[] = ["hadir", "tidak_hadir", "ragu"];

function errorResponse(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, { status, headers });
}

function toPublicWish({ id, name, message, attendance, timestamp }: Wish) {
  return { id, name, message, attendance, timestamp };
}

export async function GET(request: NextRequest) {
  try {
    const wishes = await getWishes();
    const slug = request.nextUrl.searchParams.get("slug");
    const guest = slug ? await findGuestBySlug(slug) : null;
    const status = guest ? await getGuestWishStatus(guest) : null;
    return NextResponse.json({ wishes: wishes.map(toPublicWish), status });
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
  if (typeof slug !== "string" || !slug.trim())
    return errorResponse("Link undangan tidak valid", 400);
  if (typeof message !== "string" || !message.trim())
    return errorResponse("Ucapan wajib diisi", 400);
  if (message.trim().length > MAX_WISH_LENGTH) {
    return errorResponse(`Ucapan maksimal ${MAX_WISH_LENGTH} karakter`, 400);
  }
  if (!attendanceValues.includes(attendance as Attendance)) {
    return errorResponse("Pilih status kehadiran", 400);
  }

  try {
    const guest = await findGuestBySlug(slug);
    if (!guest) return errorResponse("Nama tamu tidak terdaftar", 403);

    const status = attendance as Attendance;
    const count = status === "tidak_hadir" ? 0 : Math.floor(Number(guestCount));
    const result = await addWish(guest, {
      message: message.trim(),
      attendance: status,
      guestCount: count,
    });
    return NextResponse.json(
      { wish: toPublicWish(result.wish), status: result.status },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof WishLimitError)
      return errorResponse(
        `Kuota ucapan undangan ini (${error.limit}) sudah terpakai`,
        409,
      );
    if (error instanceof WishGuestCountError) {
      return errorResponse(
        error.max === 0
          ? "Jumlah tamu sudah terpakai semua, kirim sebagai ucapan saja"
          : `Jumlah tamu ${error.min} sampai ${error.max} orang`,
        400,
      );
    }
    return errorResponse("Gagal mengirim ucapan", 500);
  }
}