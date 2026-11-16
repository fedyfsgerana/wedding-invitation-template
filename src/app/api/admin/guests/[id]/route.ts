import { NextResponse, type NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/lib/session";
import { deleteGuest, setGuestSent } from "@/lib/sheets";

type RouteContext = {
    params: Promise<{ id: string }>;
};

function unauthorized() {
    return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
    if (!(await isAdminAuthenticated())) return unauthorized();
    const { id } = await params;

    let sent: unknown;
    try {
        ({ sent } = await request.json());
    } catch {
        return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
    }
    if (typeof sent !== "boolean") {
        return NextResponse.json({ error: "Status kirim tidak valid" }, { status: 400 });
    }

    try {
        const updated = await setGuestSent(id, sent);
        if (!updated) return NextResponse.json({ error: "Tamu tidak ditemukan" }, { status: 404 });
        return NextResponse.json({ id, sent });
    } catch {
        return NextResponse.json({ error: "Gagal memperbarui tamu" }, { status: 500 });
    }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
    if (!(await isAdminAuthenticated())) return unauthorized();
    const { id } = await params;

    try {
        const deleted = await deleteGuest(id);
        if (!deleted) return NextResponse.json({ error: "Tamu tidak ditemukan" }, { status: 404 });
        return NextResponse.json({ id });
    } catch {
        return NextResponse.json({ error: "Gagal menghapus tamu" }, { status: 500 });
    }
}
