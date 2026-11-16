import { NextResponse, type NextRequest } from "next/server";
import { getClientIp, rateLimit, rateLimits } from "@/lib/rateLimit";
import { clearSessionCookie, isAdminAuthenticated, setSessionCookie, verifyPassword } from "@/lib/session";

export async function GET() {
    return NextResponse.json({ authenticated: await isAdminAuthenticated() });
}

export async function POST(request: NextRequest) {
    const ip = getClientIp(request.headers);
    const { limit, windowMs } = rateLimits.login;
    const limited = rateLimit(`login:${ip}`, limit, windowMs);
    if (!limited.allowed) {
        return NextResponse.json(
            { error: "Terlalu banyak percobaan. Coba lagi nanti." },
            { status: 429, headers: { "Retry-After": String(limited.retryAfterSeconds) } },
        );
    }

    let password: unknown;
    try {
        ({ password } = await request.json());
    } catch {
        return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
    }

    if (typeof password !== "string" || !verifyPassword(password)) {
        return NextResponse.json({ error: "Password salah" }, { status: 401 });
    }

    try {
        await setSessionCookie();
        return NextResponse.json({ authenticated: true });
    } catch {
        return NextResponse.json({ error: "Konfigurasi admin belum lengkap" }, { status: 500 });
    }
}

export async function DELETE() {
    await clearSessionCookie();
    return NextResponse.json({ authenticated: false });
}
