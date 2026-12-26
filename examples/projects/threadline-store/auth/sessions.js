import { randomUUID } from "node:crypto";
import { sessions } from "../database/tables.js";

const ONE_WEEK = 7 * 24 * 60 * 60 * 1000;

/* Sample only: a real store must prove the person owns this email first. */
export function startSession(email) {
  if (!/^\S+@\S+\.\S+$/.test(email ?? "")) throw Object.assign(new Error("That email doesn't look right"), { status: 400 });
  const token = randomUUID();
  sessions.set(token, { id: email.toLowerCase(), email, expires: Date.now() + ONE_WEEK });
  return { token };
}

export function verifySession(token) {
  const session = sessions.get(token);
  if (!session || session.expires < Date.now()) {
    throw Object.assign(new Error("Please sign in"), { status: 401 });
  }
  return session;
}
