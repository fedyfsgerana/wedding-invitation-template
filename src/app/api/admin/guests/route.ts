import { NextResponse, type NextRequest } from "next/server";
import { MAX_GUEST_NAME_LENGTH, MAX_GUEST_QUOTA } from "@/lib/limits";
import { isAdminAuthenticated } from "@/lib/session";
import { addGuest, getGuests } from "@/lib/sheets";

function unauthorized() {
    return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
}

export async function GET() {
    if (!(await isAdminAuthenticated())) return unauthorized();
    try {
        const guests = await getGuests();
        return NextResponse.json({ guests });
    } catch {
        return NextResponse.json({ error: "Gagal memuat daftar tamu" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    if (!(await isAdminAuthenticated())) return unauthorized();

    let body: Record<string, unknown>;
    try {
        body = (await request.json()) ?? {};
    } catch {
        return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const quota = Math.floor(Number(body.quota));
    if (!name || name.length > MAX_GUEST_NAME_LENGTH) {
        return NextResponse.json(
            { error: `Nama wajib diisi, maksimal ${MAX_GUEST_NAME_LENGTH} karakter` },
            { status: 400 },
        );
    }
    if (!Number.isFinite(quota) || quota < 1 || quota > MAX_GUEST_QUOTA) {
        return NextResponse.json({ error: `Kuota 1 sampai ${MAX_GUEST_QUOTA} orang` }, { status: 400 });
    }

    try {
        const guest = await addGuest(name, quota);
        return NextResponse.json({ guest }, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Gagal menambah tamu" }, { status: 500 });
    }
}
