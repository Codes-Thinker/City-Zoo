import { storage } from "./storage";

const KEY = "bookings";

export const TICKET_TYPES = ["adult", "child", "foreign"];
export const TICKET_PRICES = { adult: 50, child: 25, foreign: 80 };

const FIRST_NAMES = [
  "Ahmed",
  "Fatima",
  "Mohammed",
  "Aisha",
  "Omar",
  "Mariam",
  "Khalid",
  "Noor",
  "Yusuf",
  "Layla",
  "Hassan",
  "Sara",
  "Ali",
  "Huda",
  "Ibrahim",
  "Zainab",
  "Tariq",
  "Amina",
  "Saeed",
  "Rania",
];

const LAST_NAMES = [
  "Al Thani",
  "Al Naimi",
  "Hassan",
  "Khan",
  "Rahman",
  "Ibrahim",
  "Saleh",
  "Mansour",
  "Farooq",
  "Ahmed",
  "Al Kuwari",
  "Siddiqui",
];

const makeRandom = (seed) => {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const toKey = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

const buildSeed = () => {
  const random = makeRandom(2026);
  const pick = (list) => list[Math.floor(random() * list.length)];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const list = [];

  for (let offset = -7; offset <= 364; offset += 1) {
    const day = new Date(today);
    day.setDate(today.getDate() - offset);

    let count = 0;
    if (offset < 0) count = 1;
    else if (offset < 14) count = 3 + Math.floor(random() * 4);
    else if (random() < 0.45) count = 1 + Math.floor(random() * 2);

    for (let index = 0; index < count; index += 1) {
      const roll = random();
      const type = roll < 0.5 ? "adult" : roll < 0.8 ? "child" : "foreign";
      const tickets = 1 + Math.floor(random() * 5);
      const statusRoll = random();
      const status =
        statusRoll < 0.8 ? "booked" : statusRoll < 0.93 ? "pending" : "cancelled";

      const created = new Date(day);
      created.setHours(8 + Math.floor(random() * 10), Math.floor(random() * 60));
      const createdAt =
        offset < 0
          ? new Date(Date.now() - Math.floor(random() * 48) * 3600000)
          : created;

      const first = pick(FIRST_NAMES);
      list.push({
        id: `b_seed_${list.length + 1}`,
        name: `${first} ${pick(LAST_NAMES)}`,
        email: `${first.toLowerCase()}${list.length + 1}@example.com`,
        tickets,
        type,
        date: toKey(day),
        amount: tickets * TICKET_PRICES[type],
        status,
        createdAt: createdAt.toISOString(),
      });
    }
  }

  return list;
};

const readAll = () => {
  const data = storage.get(KEY, null);
  if (data === null) {
    const seed = buildSeed();
    storage.set(KEY, seed);
    return seed;
  }
  return data;
};

const byNewest = (a, b) => b.createdAt.localeCompare(a.createdAt);

export const listBookings = async () => [...readAll()].sort(byNewest);

export const getBooking = async (id) =>
  readAll().find((item) => item.id === id) || null;

export const addBooking = async ({
  name,
  email,
  tickets,
  date,
  type = "adult",
}) => {
  const count = Number(tickets);
  const booking = {
    id: `b_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    tickets: count,
    type,
    date,
    amount: count * TICKET_PRICES[type],
    status: "booked",
    createdAt: new Date().toISOString(),
  };
  storage.set(KEY, [booking, ...readAll()]);
  return booking;
};

export const updateBookingStatus = async (id, status) => {
  const next = readAll().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  storage.set(KEY, next);
  return next.find((item) => item.id === id) || null;
};

export const deleteBooking = async (id) => {
  storage.set(
    KEY,
    readAll().filter((item) => item.id !== id)
  );
};