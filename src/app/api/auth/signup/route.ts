import crypto from "crypto";
import { NextResponse } from "next/server";
import {
  createSessionToken,
  hashPassword,
  readUsers,
  SESSION_COOKIE_NAME,
  toPublicUser,
  writeUsers,
  type StoredUser,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "");
    const purpose =
      body?.purpose === "ready-made" ? "ready-made" : "custom-build";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const users = await readUsers();
    if (users.some((u) => u.email === email)) {
      return NextResponse.json(
        { error: "An account with this email already exists. Try signing in instead." },
        { status: 409 }
      );
    }

    const { hash, salt } = hashPassword(password);
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email,
      purpose,
      passwordHash: hash,
      passwordSalt: salt,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    await writeUsers(users);

    const token = createSessionToken(newUser.id, true);
    const response = NextResponse.json({
      ok: true,
      user: toPublicUser(newUser),
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 14 * 24 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to create account right now." },
      { status: 500 }
    );
  }
}
