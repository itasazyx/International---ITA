import crypto from "crypto";
import { cookies } from "next/headers";
import { readJsonArray, writeJsonArray } from "./store";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  purpose: "ready-made" | "custom-build";
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  purpose: "ready-made" | "custom-build";
  createdAt: string;
}

export const SESSION_COOKIE_NAME = "ita_session";

const USERS_KEY = "ita:users";
const USERS_FILE = "users.json";
const SESSION_SECRET =
  process.env.ITA_AUTH_SECRET || "ita-local-dev-secret-change-in-production";

export async function readUsers(): Promise<StoredUser[]> {
  return readJsonArray<StoredUser>(USERS_KEY, USERS_FILE);
}

export async function writeUsers(users: StoredUser[]): Promise<void> {
  await writeJsonArray(USERS_KEY, USERS_FILE, users);
}

export function hashPassword(password: string, salt?: string) {
  const usedSalt = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, usedSalt, 64).toString("hex");
  return { hash, salt: usedSalt };
}

export function verifyPassword(password: string, storedHash: string, storedSalt: string) {
  const { hash } = hashPassword(password, storedSalt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(storedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    purpose: user.purpose,
    createdAt: user.createdAt,
  };
}

interface SessionPayload {
  userId: string;
  exp: number;
}

export function createSessionToken(userId: string, remember = true): string {
  const days = remember ? 14 : 1;
  const payload: SessionPayload = {
    userId,
    exp: Date.now() + days * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!payload.userId || typeof payload.exp !== "number" || payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifySessionToken(token);
  if (!payload) return null;

  const users = await readUsers();
  const found = users.find((u) => u.id === payload.userId);
  return found ? toPublicUser(found) : null;
}
