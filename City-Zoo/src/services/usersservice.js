import { storage } from "./storage";

const KEY = "users";

const fail = (code) => {
  const error = new Error(code);
  error.code = code;
  return error;
};

const readAll = () => storage.get(KEY, []);

const publicUser = ({ password, ...rest }) => rest;

const byNewest = (a, b) => b.createdAt.localeCompare(a.createdAt);

const adminCount = (list) => list.filter((item) => item.role === "admin").length;

export const listUsers = async () =>
  readAll().map(publicUser).sort(byNewest);

export const createUser = async ({ name, email, password, role = "visitor" }) => {
  const users = readAll();
  const cleanEmail = email.trim().toLowerCase();
  if (users.some((item) => item.email === cleanEmail)) {
    throw fail("emailTaken");
  }
  const user = {
    id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim(),
    email: cleanEmail,
    password,
    role,
    createdAt: new Date().toISOString(),
  };
  storage.set(KEY, [...users, user]);
  return publicUser(user);
};

export const updateUserRole = async (id, role) => {
  const users = readAll();
  const target = users.find((item) => item.id === id);
  if (!target) throw fail("notFound");
  if (target.role === "admin" && role !== "admin" && adminCount(users) <= 1) {
    throw fail("lastAdmin");
  }
  const next = users.map((item) => (item.id === id ? { ...item, role } : item));
  storage.set(KEY, next);
  return publicUser(next.find((item) => item.id === id));
};

export const deleteUser = async (id) => {
  const users = readAll();
  const target = users.find((item) => item.id === id);
  if (!target) return;
  if (target.role === "admin" && adminCount(users) <= 1) {
    throw fail("lastAdmin");
  }
  storage.set(
    KEY,
    users.filter((item) => item.id !== id)
  );
};