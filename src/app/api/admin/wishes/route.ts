import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/session";
import { getWishes } from "@/lib/sheets";

export async function GET() {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
    }
    try {
        const wishes = await getWishes();
        return NextResponse.json({ wishes });
    } catch {
        return NextResponse.json({ error: "Gagal memuat ucapan" }, { status: 500 });
    }
}
