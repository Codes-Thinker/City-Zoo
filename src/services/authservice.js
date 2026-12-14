import { storage } from "./storage";

const USERS = "users";
const SESSION = "session";

const seedAdmin = {
  id: "u_admin",
  name: "Zoo Admin",
  email: "admin@wildlifezoo.com",
  password: "Admin@123",
  role: "admin",
  createdAt: "2025-01-01T00:00:00.000Z",
};

const fail = (code) => {
  const error = new Error(code);
  error.code = code;
  return error;
};

const publicUser = ({ password, ...rest }) => rest;

const normalize = (email) => email.trim().toLowerCase();

const readUsers = () => {
  const users = storage.get(USERS, null);
  if (users === null) {
    storage.set(USERS, [seedAdmin]);
    return [seedAdmin];
  }
  return users;
};

export const getSession = async () => {
  const users = readUsers();
  const id = storage.get(SESSION, null);
  if (!id) return null;
  const user = users.find((item) => item.id === id);
  return user ? publicUser(user) : null;
};

export const login = async ({ email, password }) => {
  const user = readUsers().find(
    (item) => item.email === normalize(email) && item.password === password
  );
  if (!user) throw fail("invalidCredentials");
  storage.set(SESSION, user.id);
  return publicUser(user);
};

export const register = async ({ name, email, password }) => {
  const users = readUsers();
  const cleanEmail = normalize(email);
  if (users.some((item) => item.email === cleanEmail)) {
    throw fail("emailTaken");
  }
  const user = {
    id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim(),
    email: cleanEmail,
    password,
    role: "visitor",
    createdAt: new Date().toISOString(),
  };
  storage.set(USERS, [...users, user]);
  storage.set(SESSION, user.id);
  return publicUser(user);
};

export const logout = async () => {
  storage.remove(SESSION);
};