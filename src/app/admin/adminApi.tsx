"use client";

import type { Guest, Wish } from "@/types";

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; error: string };

export type AdminData = {
    guests: Guest[];
    wishes: Wish[];
};

const jsonHeaders = { "Content-Type": "application/json" };

async function request<T>(
    input: string,
    init: RequestInit | undefined,
    pick: (body: Record<string, unknown>) => T,
): Promise<ApiResult<T>> {
    try {
        const response = await fetch(input, init);
        const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
        if (!response.ok) {
            return {
                ok: false,
                status: response.status,
                error: typeof body.error === "string" ? body.error : "Terjadi kesalahan",
            };
        }
        return { ok: true, data: pick(body) };
    } catch {
        return { ok: false, status: 0, error: "Koneksi bermasalah. Silakan coba lagi." };
    }
}

const adminApi = {
    async load(): Promise<ApiResult<AdminData>> {
        const [guests, wishes] = await Promise.all([
            request("/api/admin/guests", undefined, (body) => body.guests as Guest[]),
            request("/api/admin/wishes", undefined, (body) => body.wishes as Wish[]),
        ]);
        if (!guests.ok) return guests;
        if (!wishes.ok) return wishes;
        return { ok: true, data: { guests: guests.data, wishes: wishes.data } };
    },
    addGuest: (name: string, quota: number) =>
        request(
            "/api/admin/guests",
            { method: "POST", headers: jsonHeaders, body: JSON.stringify({ name, quota }) },
            (body) => body.guest as Guest,
        ),
    setGuestSent: (id: string, sent: boolean) =>
        request(
            `/api/admin/guests/${id}`,
            { method: "PATCH", headers: jsonHeaders, body: JSON.stringify({ sent }) },
            () => null,
        ),
    deleteGuest: (id: string) => request(`/api/admin/guests/${id}`, { method: "DELETE" }, () => null),
    deleteWish: (id: string) => request(`/api/admin/wishes/${id}`, { method: "DELETE" }, () => null),
    logout: () => request("/api/admin/session", { method: "DELETE" }, () => null),
};

export function useAdminApi() {
    return adminApi;
}
