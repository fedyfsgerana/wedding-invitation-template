import { NextResponse, type NextRequest } from "next/server";
import { isAdminAuthenticated } from "@/lib/session";
import { deleteWish } from "@/lib/sheets";

type RouteContext = {
    params: Promise<{ id: string }>;
};

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
    }
    const { id } = await params;

    try {
        const deleted = await deleteWish(id);
        if (!deleted) return NextResponse.json({ error: "Ucapan tidak ditemukan" }, { status: 404 });
        return NextResponse.json({ id });
    } catch {
        return NextResponse.json({ error: "Gagal menghapus ucapan" }, { status: 500 });
    }
}
