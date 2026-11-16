import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "admin_session";
const sessionMaxAgeSeconds = 60 * 60 * 12;

function getSecret() {
    const secret = process.env.ADMIN_SESSION_SECRET;
    if (!secret || secret.length < 16) throw new Error("ADMIN_SESSION_SECRET minimal 16 karakter");
    return secret;
}

function sign(payload: string) {
    return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

function safeEqual(a: Buffer, b: Buffer) {
    return a.length === b.length && timingSafeEqual(a, b);
}

function hash(value: string) {
    return createHash("sha256").update(value).digest();
}

export function createSessionToken() {
    const payload = String(Date.now() + sessionMaxAgeSeconds * 1000);
    return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token?: string) {
    if (!token) return false;
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return false;
    try {
        const valid = safeEqual(Buffer.from(signature), Buffer.from(sign(payload)));
        return valid && Number(payload) > Date.now();
    } catch {
        return false;
    }
}

export function verifyPassword(input: string) {
    const password = process.env.ADMIN_PASSWORD;
    if (!password) return false;
    return safeEqual(hash(input), hash(password));
}

export async function setSessionCookie() {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, createSessionToken(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: sessionMaxAgeSeconds,
    });
}

export async function clearSessionCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE);
}

export async function isAdminAuthenticated() {
    const cookieStore = await cookies();
    return verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}
