import { randomUUID } from "crypto";
import { google, type sheets_v4 } from "googleapis";
import type { Attendance, Guest, Wish, WishStatus } from "@/types";

const guestsSheet = process.env.GOOGLE_GUESTS_SHEET || "Guests";
const wishesSheet = process.env.GOOGLE_WISHES_SHEET || "Wishes";
const attendanceValues: Attendance[] = ["hadir", "tidak_hadir", "ragu"];

const cacheTtlMs = 30_000;
const staleRetryMs = 5_000;
const batchWindowMs = 1_500;
const maxRetries = 3;
const retryBaseMs = 400;
const transientStatuses: readonly number[] = [429, 500, 502, 503, 504];
const quotaStatuses: readonly number[] = [429];
const transientCodes = ["ECONNRESET", "ETIMEDOUT", "EAI_AGAIN", "ECONNREFUSED"];

let sheetsClient: sheets_v4.Sheets | null = null;
const sheetIdCache = new Map<string, number>();

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

function getStatus(error: unknown) {
  const source = error as {
    status?: unknown;
    code?: unknown;
    response?: { status?: unknown };
  };
  const value = Number(source.status ?? source.response?.status ?? source.code);
  return Number.isFinite(value) ? value : 0;
}

function getCode(error: unknown) {
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : "";
}

async function withRetry<T>(
  label: string,
  operation: () => Promise<T>,
  retryOn: readonly number[] = transientStatuses,
) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      const status = getStatus(error);
      const retryable =
        retryOn.includes(status) ||
        (retryOn === transientStatuses &&
          transientCodes.includes(getCode(error)));
      if (!retryable || attempt >= maxRetries) {
        console.error(`[sheets] ${label} gagal`, {
          status,
          attempt,
          message: error instanceof Error ? error.message : String(error),
        });
        throw error;
      }
      await sleep(retryBaseMs * 2 ** attempt + Math.random() * 200);
    }
  }
}

function createCache<T>(label: string, load: () => Promise<T>) {
  let value: T | undefined;
  let expiresAt = 0;
  let pending: Promise<T> | null = null;
  let generation = 0;

  function read(): Promise<T> {
    if (value !== undefined && Date.now() < expiresAt)
      return Promise.resolve(value);
    if (pending) return pending;
    const startedAt = generation;
    pending = load()
      .then((loaded) => {
        if (startedAt === generation) {
          value = loaded;
          expiresAt = Date.now() + cacheTtlMs;
        }
        return loaded;
      })
      .catch((error) => {
        if (value === undefined) throw error;
        console.warn(
          `[sheets] ${label}: memakai data cache lama karena pembacaan gagal`,
        );
        expiresAt = Date.now() + staleRetryMs;
        return value;
      })
      .finally(() => {
        pending = null;
      });
    return pending;
  }

  async function refresh(): Promise<T> {
    generation += 1;
    const startedAt = generation;
    const loaded = await load();
    if (startedAt === generation) {
      value = loaded;
      expiresAt = Date.now() + cacheTtlMs;
    }
    return loaded;
  }

  function update(change: (current: T) => T) {
    generation += 1;
    if (value !== undefined) value = change(value);
  }

  return { read, refresh, update };
}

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
  const response = await withRetry(`baca ${sheet}`, () =>
    getClient().spreadsheets.values.get({
      spreadsheetId: getSpreadsheetId(),
      range: `${sheet}!A2:G`,
    }),
  );
  return (response.data.values ?? []) as string[][];
}

type AppendRow = (string | number | boolean)[];

type AppendQueue = {
  items: {
    row: AppendRow;
    resolve: () => void;
    reject: (error: unknown) => void;
  }[];
  timer: ReturnType<typeof setTimeout> | null;
  flushing: boolean;
  lastSentAt: number;
};

const appendQueues = new Map<string, AppendQueue>();

function getAppendQueue(sheet: string) {
  let queue = appendQueues.get(sheet);
  if (!queue) {
    queue = { items: [], timer: null, flushing: false, lastSentAt: 0 };
    appendQueues.set(sheet, queue);
  }
  return queue;
}

function scheduleFlush(sheet: string, queue: AppendQueue) {
  if (queue.timer || queue.flushing || queue.items.length === 0) return;
  const wait = Math.max(0, queue.lastSentAt + batchWindowMs - Date.now());
  queue.timer = setTimeout(() => {
    queue.timer = null;
    void flushAppends(sheet, queue);
  }, wait);
}

async function flushAppends(sheet: string, queue: AppendQueue) {
  const batch = queue.items.splice(0);
  if (batch.length === 0) return;
  queue.flushing = true;
  queue.lastSentAt = Date.now();
  try {
    const response = await withRetry(
      `tulis ${sheet}`,
      () =>
        getClient().spreadsheets.values.append({
          spreadsheetId: getSpreadsheetId(),
          range: `${sheet}!A:G`,
          valueInputOption: "RAW",
          insertDataOption: "INSERT_ROWS",
          requestBody: { values: batch.map((item) => item.row) },
        }),
      quotaStatuses,
    );
    const written = response.data.updates?.updatedRows ?? 0;
    if (written < batch.length) {
      throw new Error(`Hanya ${written} dari ${batch.length} baris tertulis`);
    }
    batch.forEach((item) => item.resolve());
  } catch (error) {
    batch.forEach((item) => item.reject(error));
  } finally {
    queue.flushing = false;
    scheduleFlush(sheet, queue);
  }
}

function appendRow(sheet: string, row: AppendRow) {
  return new Promise<void>((resolve, reject) => {
    const queue = getAppendQueue(sheet);
    queue.items.push({ row, resolve, reject });
    scheduleFlush(sheet, queue);
  });
}

async function getSheetId(sheet: string) {
  const cached = sheetIdCache.get(sheet);
  if (cached !== undefined) return cached;
  const response = await withRetry(`info ${sheet}`, () =>
    getClient().spreadsheets.get({
      spreadsheetId: getSpreadsheetId(),
      fields: "sheets.properties(sheetId,title)",
    }),
  );
  const match = response.data.sheets?.find(
    (item) => item.properties?.title === sheet,
  );
  const sheetId = match?.properties?.sheetId;
  if (sheetId === undefined || sheetId === null)
    throw new Error(`Sheet ${sheet} tidak ditemukan`);
  sheetIdCache.set(sheet, sheetId);
  return sheetId;
}

async function deleteRowById(sheet: string, id: string) {
  const rows = await readRows(sheet);
  const index = rows.findIndex((row) => row[0] === id);
  if (index === -1) return false;
  const sheetId = await getSheetId(sheet);
  await withRetry(
    `hapus ${sheet}`,
    () =>
      getClient().spreadsheets.batchUpdate({
        spreadsheetId: getSpreadsheetId(),
        requestBody: {
          requests: [
            {
              deleteDimension: {
                range: {
                  sheetId,
                  dimension: "ROWS",
                  startIndex: index + 1,
                  endIndex: index + 2,
                },
              },
            },
          ],
        },
      }),
    quotaStatuses,
  );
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
  const attendance = attendanceValues.includes(row[3] as Attendance)
    ? (row[3] as Attendance)
    : "ragu";
  return {
    id: row[0] ?? "",
    name: row[1] ?? "",
    message: row[2] ?? "",
    attendance,
    guestCount: Math.max(0, Number(row[4]) || 0),
    timestamp: row[5] ?? "",
    guestId: row[6] ?? "",
  };
}

const guestsCache = createCache("tamu", async () => {
  const rows = await readRows(guestsSheet);
  return rows.filter((row) => row[0]).map(toGuest);
});

const wishesCache = createCache("ucapan", async () => {
  const rows = await readRows(wishesSheet);
  return rows
    .filter((row) => row[0])
    .map(toWish)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
});

export function slugify(name: string) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getGuests() {
  return guestsCache.read();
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
  await appendRow(guestsSheet, [
    guest.id,
    guest.name,
    guest.slug,
    guest.quota,
    guest.sent,
    guest.createdAt,
  ]);
  guestsCache.update((current) => [...current, guest]);
  return guest;
}

export async function setGuestSent(id: string, sent: boolean) {
  const rows = await readRows(guestsSheet);
  const index = rows.findIndex((row) => row[0] === id);
  if (index === -1) return false;
  await withRetry(`ubah ${guestsSheet}`, () =>
    getClient().spreadsheets.values.update({
      spreadsheetId: getSpreadsheetId(),
      range: `${guestsSheet}!E${index + 2}`,
      valueInputOption: "RAW",
      requestBody: { values: [[sent]] },
    }),
  );
  guestsCache.update((current) =>
    current.map((guest) => (guest.id === id ? { ...guest, sent } : guest)),
  );
  return true;
}

export async function deleteGuest(id: string) {
  const deleted = await deleteRowById(guestsSheet, id);
  if (deleted)
    guestsCache.update((current) => current.filter((guest) => guest.id !== id));
  return deleted;
}

export function getWishes() {
  return wishesCache.read();
}

export class WishLimitError extends Error {
  readonly limit: number;

  constructor(limit: number) {
    super(`Kuota ucapan ${limit} sudah terpakai`);
    this.limit = limit;
  }
}

export class WishGuestCountError extends Error {
  readonly min: number;
  readonly max: number;

  constructor(min: number, max: number) {
    super("Jumlah tamu di luar batas");
    this.min = min;
    this.max = max;
  }
}

export type WishInput = {
  message: string;
  attendance: Attendance;
  guestCount: number;
};

function belongsToGuest(wish: Wish, guest: Guest) {
  return wish.guestId ? wish.guestId === guest.id : wish.name === guest.name;
}

function buildWishStatus(guest: Guest, wishes: Wish[]): WishStatus {
  const own = wishes.filter((wish) => belongsToGuest(wish, guest));
  const guestsUsed = own.reduce((total, wish) => total + wish.guestCount, 0);
  return {
    limit: guest.quota,
    sent: own.length,
    guestsUsed,
    guestsRemaining: Math.max(0, guest.quota - guestsUsed),
  };
}

export async function getGuestWishStatus(guest: Guest) {
  return buildWishStatus(guest, await getWishes());
}

const guestLocks = new Map<string, Promise<unknown>>();

async function withGuestLock<T>(key: string, task: () => Promise<T>) {
  const previous = guestLocks.get(key) ?? Promise.resolve();
  const run = previous.catch(() => undefined).then(task);
  const tail = run.catch(() => undefined);
  guestLocks.set(key, tail);
  try {
    return await run;
  } finally {
    if (guestLocks.get(key) === tail) guestLocks.delete(key);
  }
}

export function addWish(guest: Guest, input: WishInput) {
  return withGuestLock(guest.id, async () => {
    const wishes = await wishesCache.refresh();
    const status = buildWishStatus(guest, wishes);
    if (status.sent >= guest.quota) throw new WishLimitError(guest.quota);

    const absent = input.attendance === "tidak_hadir";
    const min = absent || status.guestsUsed > 0 ? 0 : 1;
    const max = absent ? 0 : status.guestsRemaining;
    const count = absent ? 0 : input.guestCount;
    if (!Number.isInteger(count) || count < min || count > max) {
      throw new WishGuestCountError(min, max);
    }

    const wish: Wish = {
      id: randomUUID(),
      name: guest.name,
      message: input.message,
      attendance: input.attendance,
      guestCount: count,
      timestamp: new Date().toISOString(),
      guestId: guest.id,
    };
    await appendRow(wishesSheet, [
      wish.id,
      wish.name,
      wish.message,
      wish.attendance,
      wish.guestCount,
      wish.timestamp,
      guest.id,
    ]);
    wishesCache.update((current) => [wish, ...current]);
    return { wish, status: buildWishStatus(guest, [wish, ...wishes]) };
  });
}

export async function deleteWish(id: string) {
  const deleted = await deleteRowById(wishesSheet, id);
  if (deleted)
    wishesCache.update((current) => current.filter((wish) => wish.id !== id));
  return deleted;
}