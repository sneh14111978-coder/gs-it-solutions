import { NextResponse } from "next/server";
import { verifyPasscode } from "@/lib/adminAuth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { passcode } = body;

    const result = verifyPasscode(passcode);

    if (!result.authorized) {
      return NextResponse.json(
        { ok: false, error: "Invalid passcode. Access restricted to Owner & approved staff." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      ok: true,
      message: `Welcome! Logged in with ${result.role} privileges.`,
      role: result.role,
      token: passcode,
    });

    // Set HTTP cookie for persistence (7 days)
    res.cookies.set("gs_admin_session", passcode, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
      path: "/",
    });

    return res;
  } catch (err) {
    return NextResponse.json({ ok: false, error: "Authentication failed." }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("x-admin-passcode");
    const result = verifyPasscode(authHeader);

    if (result.authorized) {
      return NextResponse.json({ ok: true, role: result.role });
    }

    // Check cookie
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/gs_admin_session=([^;]+)/);
    if (match && match[1]) {
      const cookieResult = verifyPasscode(decodeURIComponent(match[1]));
      if (cookieResult.authorized) {
        return NextResponse.json({ ok: true, role: cookieResult.role });
      }
    }

    return NextResponse.json({ ok: false }, { status: 401 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true, message: "Logged out successfully." });
  res.cookies.delete("gs_admin_session");
  return res;
}

