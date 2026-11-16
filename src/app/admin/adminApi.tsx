"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Guest, Wish } from "@/types";
import { previewGuests, previewWishes } from "./previewData";

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; error: string };

export type AdminData = {
    guests: Guest[];
    wishes: Wish[];
};

export type AdminApi = {
    preview: boolean;
    load: () => Promise<ApiResult<AdminData>>;
    addGuest: (name: string, quota: number) => Promise<ApiResult<Guest>>;
    setGuestSent: (id: string, sent: boolean) => Promise<ApiResult<null>>;
    deleteGuest: (id: string) => Promise<ApiResult<null>>;
    deleteWish: (id: string) => Promise<ApiResult<null>>;
    logout: () => Promise<ApiResult<null>>;
};

const jsonHeaders = { "Content-Type": "application/json" };

function success<T>(data: T): ApiResult<T> {
    return { ok: true, data };
}

function failure<T>(status: number, error: string): ApiResult<T> {
    return { ok: false, status, error };
}

async function request<T>(
    input: string,
    init: RequestInit | undefined,
    pick: (body: Record<string, unknown>) => T,
): Promise<ApiResult<T>> {
    try {
        const response = await fetch(input, init);
        const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
        if (!response.ok) {
            return failure(response.status, typeof body.error === "string" ? body.error : "Terjadi kesalahan");
        }
        return success(pick(body));
    } catch {
        return failure(0, "Koneksi bermasalah. Silakan coba lagi.");
    }
}

const liveApi: AdminApi = {
    preview: false,
    async load() {
        const [guests, wishes] = await Promise.all([
            request("/api/admin/guests", undefined, (body) => body.guests as Guest[]),
            request("/api/admin/wishes", undefined, (body) => body.wishes as Wish[]),
        ]);
        if (!guests.ok) return guests;
        if (!wishes.ok) return wishes;
        return success({ guests: guests.data, wishes: wishes.data });
    },
    addGuest: (name, quota) =>
        request(
            "/api/admin/guests",
            { method: "POST", headers: jsonHeaders, body: JSON.stringify({ name, quota }) },
            (body) => body.guest as Guest,
        ),
    setGuestSent: (id, sent) =>
        request(
            `/api/admin/guests/${id}`,
            { method: "PATCH", headers: jsonHeaders, body: JSON.stringify({ sent }) },
            () => null,
        ),
    deleteGuest: (id) => request(`/api/admin/guests/${id}`, { method: "DELETE" }, () => null),
    deleteWish: (id) => request(`/api/admin/wishes/${id}`, { method: "DELETE" }, () => null),
    logout: () => request("/api/admin/session", { method: "DELETE" }, () => null),
};

function toSlug(name: string) {
    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function wait() {
    return new Promise((resolve) => setTimeout(resolve, 300));
}

function createPreviewApi(): AdminApi {
    let guests = previewGuests.map((guest) => ({ ...guest }));
    let wishes = previewWishes.map((wish) => ({ ...wish }));

    return {
        preview: true,
        async load() {
            await wait();
            return success({ guests: [...guests], wishes: [...wishes] });
        },
        async addGuest(name, quota) {
            await wait();
            const trimmed = name.trim();
            if (!trimmed) return failure(400, "Nama wajib diisi");
            const baseSlug = toSlug(trimmed) || "tamu";
            const usedSlugs = new Set(guests.map((guest) => guest.slug));
            let slug = baseSlug;
            let counter = 2;
            while (usedSlugs.has(slug)) {
                slug = `${baseSlug}-${counter}`;
                counter += 1;
            }
            const guest: Guest = {
                id: `preview-${guests.length + 1}-${slug}`,
                name: trimmed,
                slug,
                quota,
                sent: false,
                createdAt: new Date().toISOString(),
            };
            guests = [...guests, guest];
            return success(guest);
        },
        async setGuestSent(id, sent) {
            await wait();
            guests = guests.map((guest) => (guest.id === id ? { ...guest, sent } : guest));
            return success(null);
        },
        async deleteGuest(id) {
            await wait();
            guests = guests.filter((guest) => guest.id !== id);
            return success(null);
        },
        async deleteWish(id) {
            await wait();
            wishes = wishes.filter((wish) => wish.id !== id);
            return success(null);
        },
        async logout() {
            return failure(400, "Mode pratinjau tidak memakai login");
        },
    };
}

const AdminApiContext = createContext<AdminApi>(liveApi);

export function AdminApiProvider({ mode, children }: { mode: "live" | "preview"; children: ReactNode }) {
    const api = useMemo(() => (mode === "preview" ? createPreviewApi() : liveApi), [mode]);
    return <AdminApiContext value={api}>{children}</AdminApiContext>;
}

export function useAdminApi() {
    return useContext(AdminApiContext);
}
