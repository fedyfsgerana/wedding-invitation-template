const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [key, ...rest] = arg.replace(/^--/, "").split("=");
    return [key, rest.length ? rest.join("=") : "true"];
  }),
);

const base = (args.base ?? "http://localhost:3000").replace(/\/+$/, "");
const password = args.password ?? process.env.ADMIN_PASSWORD ?? "";
const total = Number(args.guests ?? 200);
const concurrency = Number(args.concurrency ?? 1);
const pace = Number(args.pace ?? 1500);
const adminDelay = Number(args.delay ?? 1100);
const cleanup = args.cleanup === "true";
const prefix = "Tamu Uji";

const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base);
if (!isLocal && args.force !== "true") {
  console.error(
    "Alamat bukan localhost. Tambahkan --force=true jika memang ingin menguji server tersebut.",
  );
  process.exit(1);
}
if (!password) {
  console.error("Isi --password=... atau variabel ADMIN_PASSWORD.");
  process.exit(1);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const results = new Map();
const expected = { wishes: 0, people: 0, guests: 0 };
let cookie = "";

function record(phase, ok, label, ms, sample = "") {
  const entry = results.get(phase) ?? {
    ok: 0,
    fail: 0,
    labels: {},
    times: [],
    samples: [],
  };
  entry[ok ? "ok" : "fail"] += 1;
  entry.labels[label] = (entry.labels[label] ?? 0) + 1;
  entry.times.push(ms);
  if (!ok && entry.samples.length < 3)
    entry.samples.push(`${label} ${sample}`.slice(0, 160));
  results.set(phase, entry);
}

async function call(method, path, { body, headers = {}, auth = false } = {}) {
  const started = performance.now();
  try {
    const response = await fetch(base + path, {
      method,
      headers: {
        ...(body ? { "content-type": "application/json" } : {}),
        ...(auth ? { cookie } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await response.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
    return {
      status: response.status,
      ms: performance.now() - started,
      text,
      json,
    };
  } catch (error) {
    return {
      status: 0,
      ms: performance.now() - started,
      text: String(error),
      json: null,
    };
  }
}

async function pool(items, limit, worker) {
  let next = 0;
  const runners = Array.from(
    { length: Math.min(limit, items.length) },
    async () => {
      while (next < items.length) {
        const index = next++;
        await worker(items[index], index);
        if (pace > 0) await sleep(pace);
      }
    },
  );
  await Promise.all(runners);
}

function percentile(values, fraction) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil(fraction * sorted.length) - 1)];
}

async function login() {
  const response = await fetch(`${base}/api/admin/session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (!response.ok) throw new Error(`Login admin gagal (${response.status})`);
  cookie = response.headers
    .getSetCookie()
    .map((item) => item.split(";")[0])
    .join("; ");
}

async function createGuest(name, quota) {
  const response = await call("POST", "/api/admin/guests", {
    body: { name, quota },
    auth: true,
  });
  const created = response.status === 201;
  record(
    "1 tambah tamu",
    created,
    String(response.status),
    response.ms,
    response.text,
  );
  if (created) expected.guests += 1;
  return created ? response.json.guest : null;
}

async function createGuests() {
  const guests = [];
  for (let index = 1; index <= total; index += 1) {
    const guest = await createGuest(
      `${prefix} ${String(index).padStart(3, "0")}`,
      2 + (index % 4),
    );
    if (guest) guests.push(guest);
    if (index % 20 === 0) console.log(`  tamu dibuat: ${index}/${total}`);
    await sleep(adminDelay);
  }
  return guests;
}

async function openInvitations(guests) {
  let done = 0;
  await pool(guests, concurrency, async (guest) => {
    const response = await call("GET", `/?to=${guest.slug}`);
    const named = response.text.includes(guest.name);
    const ok = response.status === 200 && named;
    const label =
      response.status === 200 && !named
        ? "200 tanpa nama tamu"
        : String(response.status);
    record(
      "2 buka undangan",
      ok,
      label,
      response.ms,
      response.text.slice(0, 80),
    );
    done += 1;
    if (done % 20 === 0)
      console.log(`  undangan dibuka: ${done}/${guests.length}`);
  });
}

function rsvpPayload(guest, index) {
  const roll = index % 10;
  const attendance = roll < 7 ? "hadir" : roll < 9 ? "tidak_hadir" : "ragu";
  const guestCount =
    attendance === "tidak_hadir" ? 0 : 1 + (index % guest.quota);
  return {
    slug: guest.slug,
    message: `Selamat menempuh hidup baru dari ${guest.name}`,
    attendance,
    guestCount,
  };
}

const fakeIp = (index) => `10.${(index >> 8) & 255}.${index & 255}.7`;

async function submitRsvps(guests) {
  let done = 0;
  await pool(guests, concurrency, async (guest, index) => {
    const payload = rsvpPayload(guest, index);
    const response = await call("POST", "/api/wishes", {
      body: payload,
      headers: { "x-forwarded-for": fakeIp(index + 1) },
    });
    const created = response.status === 201;
    record(
      "3 kirim RSVP dan ucapan",
      created,
      String(response.status),
      response.ms,
      response.text,
    );
    if (created) {
      expected.wishes += 1;
      expected.people += payload.guestCount;
    }
    done += 1;
    if (done % 20 === 0)
      console.log(`  RSVP terkirim: ${done}/${guests.length}`);
  });
}

async function validationChecks(guests, firstPayload) {
  const edge = await createGuest(`${prefix} Edge`, 2);
  if (!edge) return;
  const check = async (name, wantStatus, body, ip, auth = false) => {
    const response = await call("POST", "/api/wishes", {
      body,
      headers: { "x-forwarded-for": ip },
      auth,
    });
    record(
      "4 validasi dan batas",
      response.status === wantStatus,
      `${name} ${response.status}`,
      response.ms,
      response.text,
    );
    return response;
  };
  const valid = {
    slug: edge.slug,
    message: "Selamat ya",
    attendance: "hadir",
    guestCount: 2,
  };

  if (guests[0] && firstPayload)
    await check("duplikat harus 409", 409, firstPayload, "10.200.0.1");
  await check(
    "slug asing harus 403",
    403,
    { ...valid, slug: "tamu-tidak-ada-xyz" },
    "10.200.0.2",
  );
  await check(
    "ucapan kosong harus 400",
    400,
    { ...valid, message: "  " },
    "10.200.0.3",
  );
  await check(
    "ucapan 101 karakter harus 400",
    400,
    { ...valid, message: "x".repeat(101) },
    "10.200.0.4",
  );
  await check(
    "status tidak valid harus 400",
    400,
    { ...valid, attendance: "mungkin" },
    "10.200.0.5",
  );
  await check(
    "melebihi kuota harus 400",
    400,
    { ...valid, guestCount: 3 },
    "10.200.0.6",
  );
  const created = await check(
    "kiriman valid harus 201",
    201,
    valid,
    "10.200.0.7",
  );
  if (created.status === 201) {
    expected.wishes += 1;
    expected.people += valid.guestCount;
  }

  for (let attempt = 1; attempt <= 6; attempt += 1) {
    await check(
      `batas laju ke-${attempt} harus ${attempt <= 5 ? 400 : 429}`,
      attempt <= 5 ? 400 : 429,
      { ...valid, message: "" },
      "10.250.250.250",
    );
  }

  const anonymous = await call("GET", "/api/admin/guests");
  record(
    "4 validasi dan batas",
    anonymous.status === 401,
    `admin tanpa login harus 401 ${anonymous.status}`,
    anonymous.ms,
    anonymous.text,
  );
}

async function verify() {
  const publicWishes = await call("GET", "/api/wishes");
  const testWishes = (publicWishes.json?.wishes ?? []).filter((wish) =>
    wish.name.startsWith(prefix),
  );
  record(
    "5 verifikasi data",
    testWishes.length === expected.wishes,
    `jumlah ucapan ${testWishes.length}/${expected.wishes}`,
    publicWishes.ms,
  );

  const adminWishes = await call("GET", "/api/admin/wishes", { auth: true });
  const adminTest = (adminWishes.json?.wishes ?? []).filter((wish) =>
    wish.name.startsWith(prefix),
  );
  const people = adminTest
    .filter((wish) => wish.attendance !== "tidak_hadir")
    .reduce((sum, wish) => sum + wish.guestCount, 0);
  record(
    "5 verifikasi data",
    people === expected.people,
    `jumlah orang hadir ${people}/${expected.people}`,
    adminWishes.ms,
  );

  const adminGuests = await call("GET", "/api/admin/guests", { auth: true });
  const testGuests = (adminGuests.json?.guests ?? []).filter((guest) =>
    guest.name.startsWith(prefix),
  );
  record(
    "5 verifikasi data",
    testGuests.length === expected.guests,
    `jumlah tamu ${testGuests.length}/${expected.guests}`,
    adminGuests.ms,
  );
  return { wishes: adminTest, guests: testGuests };
}

async function removeTestData({ wishes, guests }) {
  console.log("Membersihkan data uji...");
  for (const wish of wishes) {
    const response = await call("DELETE", `/api/admin/wishes/${wish.id}`, {
      auth: true,
    });
    record(
      "6 bersihkan",
      response.status === 200,
      String(response.status),
      response.ms,
      response.text,
    );
    await sleep(adminDelay);
  }
  for (const guest of guests) {
    const response = await call("DELETE", `/api/admin/guests/${guest.id}`, {
      auth: true,
    });
    record(
      "6 bersihkan",
      response.status === 200,
      String(response.status),
      response.ms,
      response.text,
    );
    await sleep(adminDelay);
  }
}

function printSummary() {
  const rows = [...results.entries()].map(([phase, entry]) => ({
    tahap: phase,
    berhasil: entry.ok,
    gagal: entry.fail,
    "p50 ms": Math.round(percentile(entry.times, 0.5)),
    "p95 ms": Math.round(percentile(entry.times, 0.95)),
    "maks ms": Math.round(Math.max(...entry.times)),
  }));
  console.table(rows);
  for (const [phase, entry] of results) {
    if (entry.fail === 0) continue;
    console.log(`\n${phase}:`, entry.labels);
    entry.samples.forEach((sample) => console.log("  contoh:", sample));
  }
  const failed = [...results.values()].reduce(
    (sum, entry) => sum + entry.fail,
    0,
  );
  console.log(failed === 0 ? "\nSEMUA LOLOS" : `\nADA ${failed} KEGAGALAN`);
  process.exitCode = failed === 0 ? 0 : 1;
}

async function main() {
  console.log(
    `Uji ${base} | tamu ${total} | concurrency ${concurrency} | jeda ${pace} ms`,
  );
  await login();
  console.log("Tahap 1: tambah tamu");
  const guests = await createGuests();
  console.log("Tahap 2: buka undangan");
  await openInvitations(guests);
  console.log("Tahap 3: kirim RSVP dan ucapan");
  await submitRsvps(guests);
  console.log("Tahap 4: validasi dan batas");
  await validationChecks(guests, guests[0] ? rsvpPayload(guests[0], 0) : null);
  console.log("Tahap 5: verifikasi data");
  const data = await verify();
  if (cleanup) await removeTestData(data);
  printSummary();
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
