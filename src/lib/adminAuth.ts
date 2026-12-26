import { cookies } from "next/headers";

export interface AuthResult {
  authorized: boolean;
  role?: "owner" | "employee";
  error?: string;
}

export function verifyPasscode(code: string | null | undefined): AuthResult {
  if (!code) {
    return { authorized: false, error: "Missing authorization passcode." };
  }

  const ownerCode = process.env.ADMIN_PASSCODE;
  const staffCode = process.env.EMPLOYEE_PASSCODE;

  const trimmed = code.trim();

  if (trimmed === ownerCode) {
    return { authorized: true, role: "owner" };
  }

  if (trimmed === staffCode) {
    return { authorized: true, role: "employee" };
  }

  return { authorized: false, error: "Invalid passcode. Access denied." };
}

export function checkRequestAuth(req: Request): AuthResult {
  // 1. Check header x-admin-passcode
  const headerCode = req.headers.get("x-admin-passcode");
  if (headerCode) {
    return verifyPasscode(headerCode);
  }

  // 2. Check Authorization Bearer header
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7);
    return verifyPasscode(token);
  }

  // 3. Check Cookie
  try {
    const cookieStore = cookies();
    const cookieSession = cookieStore.get("gs_admin_session")?.value;
    if (cookieSession) {
      return verifyPasscode(cookieSession);
    }
  } catch {
    // If running in edge or contexts without cookies()
  }

  return { authorized: false, error: "Authorization required. Please log in." };
}

