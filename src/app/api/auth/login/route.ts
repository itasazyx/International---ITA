import { NextResponse } from "next/server";
import {
  createSessionToken,
  readUsers,
  SESSION_COOKIE_NAME,
  toPublicUser,
  verifyPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "");
    const remember = Boolean(body?.remember ?? true);

    if (!email || !password) {
      return NextResponse.json(
        { error: "Please enter both your email and password." },
        { status: 400 }
      );
    }

    const users = await readUsers();
    const user = users.find((u) => u.email === email);

    if (!user || !verifyPassword(password, user.passwordHash, user.passwordSalt)) {
      return NextResponse.json(
        { error: "Incorrect email or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(user.id, remember);
    const response = NextResponse.json({
      ok: true,
      user: toPublicUser(user),
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: remember ? 14 * 24 * 60 * 60 : 24 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to sign in right now." },
      { status: 500 }
    );
  }
}
