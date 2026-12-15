import { storage } from "./storage";

const KEY = "messages";

export const MESSAGES_EVENT = "zoo-messages-changed";

const hoursAgo = (hours) =>
  new Date(Date.now() - hours * 3600000).toISOString();

const buildSeed = () => [
  {
    id: "m_seed_1",
    name: "Fatima Al Naimi",
    email: "fatima.naimi@example.com",
    phone: "+974 5551 2201",
    subject: "School trip booking",
    message:
      "Hello, we are a primary school group of 45 students and would like to visit next month. Do you offer group discounts and a guided tour?",
    read: false,
    createdAt: hoursAgo(2),
  },
  {
    id: "m_seed_2",
    name: "Ahmed Hassan",
    email: "ahmed.hassan@example.com",
    phone: "",
    subject: "Opening hours during Ramadan",
    message:
      "Could you please confirm the zoo opening hours during Ramadan? We would like to plan an evening visit with the family.",
    read: false,
    createdAt: hoursAgo(9),
  },
  {
    id: "m_seed_3",
    name: "Sara Khan",
    email: "sara.khan@example.com",
    phone: "+974 5550 7734",
    subject: "Volunteer opportunities",
    message:
      "I am a veterinary student and would love to volunteer on weekends. Is there an application process?",
    read: false,
    createdAt: hoursAgo(26),
  },
  {
    id: "m_seed_4",
    name: "Omar Al Kuwari",
    email: "omar.kuwari@example.com",
    phone: "",
    subject: "Lost item at the zoo",
    message:
      "I think I left a blue backpack near the camel enclosure on Friday afternoon. Please let me know if it was found.",
    read: true,
    createdAt: hoursAgo(52),
  },
  {
    id: "m_seed_5",
    name: "Noor Rahman",
    email: "noor.rahman@example.com",
    phone: "+974 5552 9981",
    subject: "Birthday party package",
    message:
      "We are planning a birthday for 15 children. Do you have a party package that includes a feeding session?",
    read: true,
    createdAt: hoursAgo(120),
  },
  {
    id: "m_seed_6",
    name: "Yusuf Ibrahim",
    email: "yusuf.ibrahim@example.com",
    phone: "",
    subject: "",
    message:
      "We had a wonderful visit yesterday. The staff were friendly and the children loved the animal shows. Thank you!",
    read: true,
    createdAt: hoursAgo(300),
  },
];

const readAll = () => {
  const data = storage.get(KEY, null);
  if (data === null) {
    const seed = buildSeed();
    storage.set(KEY, seed);
    return seed;
  }
  return data;
};

const write = (list) => {
  if (!storage.set(KEY, list)) throw new Error("saveFailed");
  window.dispatchEvent(new Event(MESSAGES_EVENT));
};

const byNewest = (a, b) => b.createdAt.localeCompare(a.createdAt);

export const listMessages = async () => [...readAll()].sort(byNewest);

export const getMessage = async (id) =>
  readAll().find((item) => item.id === id) || null;

export const countUnread = async () =>
  readAll().filter((item) => !item.read).length;

export const addMessage = async ({
  name,
  email,
  phone = "",
  topic = "",
  subject = "",
  message,
}) => {
  const entry = {
    id: `m_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    topic,
    subject: subject.trim(),
    message: message.trim(),
    read: false,
    createdAt: new Date().toISOString(),
  };
  write([entry, ...readAll()]);
  return entry;
};

export const setMessageRead = async (id, read) => {
  write(readAll().map((item) => (item.id === id ? { ...item, read } : item)));
};

export const markAllRead = async () => {
  write(readAll().map((item) => ({ ...item, read: true })));
};

export const deleteMessage = async (id) => {
  write(readAll().filter((item) => item.id !== id));
};