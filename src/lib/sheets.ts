import { randomUUID } from "crypto";
import { google, type sheets_v4 } from "googleapis";
import type { Attendance, Guest, Wish } from "@/types";

const guestsSheet = process.env.GOOGLE_GUESTS_SHEET || "Guests";
const wishesSheet = process.env.GOOGLE_WISHES_SHEET || "Wishes";
const attendanceValues: Attendance[] = ["hadir", "tidak_hadir", "ragu"];

let sheetsClient: sheets_v4.Sheets | null = null;
const sheetIdCache = new Map<string, number>();

function getSpreadsheetId() {
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;
    if (!spreadsheetId) throw new Error("GOOGLE_SHEET_ID belum diisi");
    return spreadsheetId;
}

function getClient() {
    if (sheetsClient) return sheetsClient;
    const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
    if (!email || !key) throw new Error("Kredensial service account belum diisi");
    const auth = new google.auth.JWT({
        email,
        key,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    sheetsClient = google.sheets({ version: "v4", auth });
    return sheetsClient;
}

async function readRows(sheet: string) {
    const response = await getClient().spreadsheets.values.get({
        spreadsheetId: getSpreadsheetId(),
        range: `${sheet}!A2:F`,
    });
    return (response.data.values ?? []) as string[][];
}

async function appendRow(sheet: string, row: (string | number | boolean)[]) {
    await getClient().spreadsheets.values.append({
        spreadsheetId: getSpreadsheetId(),
        range: `${sheet}!A:F`,
        valueInputOption: "RAW",
        insertDataOption: "INSERT_ROWS",
        requestBody: { values: [row] },
    });
}

async function getSheetId(sheet: string) {
    const cached = sheetIdCache.get(sheet);
    if (cached !== undefined) return cached;
    const response = await getClient().spreadsheets.get({
        spreadsheetId: getSpreadsheetId(),
        fields: "sheets.properties(sheetId,title)",
    });
    const match = response.data.sheets?.find((item) => item.properties?.title === sheet);
    const sheetId = match?.properties?.sheetId;
    if (sheetId === undefined || sheetId === null) throw new Error(`Sheet ${sheet} tidak ditemukan`);
    sheetIdCache.set(sheet, sheetId);
    return sheetId;
}

async function deleteRowById(sheet: string, id: string) {
    const rows = await readRows(sheet);
    const index = rows.findIndex((row) => row[0] === id);
    if (index === -1) return false;
    const sheetId = await getSheetId(sheet);
    await getClient().spreadsheets.batchUpdate({
        spreadsheetId: getSpreadsheetId(),
        requestBody: {
            requests: [
                {
                    deleteDimension: {
                        range: { sheetId, dimension: "ROWS", startIndex: index + 1, endIndex: index + 2 },
                    },
                },
            ],
        },
    });
    return true;
}

function toGuest(row: string[]): Guest {
    return {
        id: row[0] ?? "",
        name: row[1] ?? "",
        slug: row[2] ?? "",
        quota: Math.max(1, Number(row[3]) || 1),
        sent: String(row[4] ?? "").toUpperCase() === "TRUE",
        createdAt: row[5] ?? "",
    };
}

function toWish(row: string[]): Wish {
    const attendance = attendanceValues.includes(row[3] as Attendance) ? (row[3] as Attendance) : "ragu";
    return {
        id: row[0] ?? "",
        name: row[1] ?? "",
        message: row[2] ?? "",
        attendance,
        guestCount: Math.max(0, Number(row[4]) || 0),
        timestamp: row[5] ?? "",
    };
}

export function slugify(name: string) {
    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export async function getGuests() {
    const rows = await readRows(guestsSheet);
    return rows.filter((row) => row[0]).map(toGuest);
}

export async function findGuestBySlug(slug: string) {
    const guests = await getGuests();
    return guests.find((guest) => guest.slug === slugify(slug)) ?? null;
}

export async function addGuest(name: string, quota: number) {
    const guests = await getGuests();
    const baseSlug = slugify(name) || "tamu";
    const usedSlugs = new Set(guests.map((guest) => guest.slug));
    let slug = baseSlug;
    let counter = 2;
    while (usedSlugs.has(slug)) {
        slug = `${baseSlug}-${counter}`;
        counter += 1;
    }
    const guest: Guest = {
        id: randomUUID(),
        name: name.trim(),
        slug,
        quota: Math.max(1, Math.floor(quota)),
        sent: false,
        createdAt: new Date().toISOString(),
    };
    await appendRow(guestsSheet, [guest.id, guest.name, guest.slug, guest.quota, guest.sent, guest.createdAt]);
    return guest;
}

export async function setGuestSent(id: string, sent: boolean) {
    const rows = await readRows(guestsSheet);
    const index = rows.findIndex((row) => row[0] === id);
    if (index === -1) return false;
    await getClient().spreadsheets.values.update({
        spreadsheetId: getSpreadsheetId(),
        range: `${guestsSheet}!E${index + 2}`,
        valueInputOption: "RAW",
        requestBody: { values: [[sent]] },
    });
    return true;
}

export function deleteGuest(id: string) {
    return deleteRowById(guestsSheet, id);
}

export async function getWishes() {
    const rows = await readRows(wishesSheet);
    return rows
        .filter((row) => row[0])
        .map(toWish)
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

export async function addWish(input: Omit<Wish, "id" | "timestamp">) {
    const wish: Wish = {
        ...input,
        id: randomUUID(),
        timestamp: new Date().toISOString(),
    };
    await appendRow(wishesSheet, [wish.id, wish.name, wish.message, wish.attendance, wish.guestCount, wish.timestamp]);
    return wish;
}

export function deleteWish(id: string) {
    return deleteRowById(wishesSheet, id);
}
