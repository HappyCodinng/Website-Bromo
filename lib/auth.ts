import { createHmac, timingSafeEqual } from "crypto";
import { anonClient, isSupabaseConfigured } from "./supabase";

/* ============================================================
   Auth admin (1 akun).
   - Supabase aktif  -> validasi via Supabase Auth (email/password).
   - Tanpa Supabase  -> validasi via env ADMIN_EMAIL / ADMIN_PASSWORD.
   Sesi dikelola lewat cookie bertanda tangan (HMAC), tanpa dependensi ekstra.
   ============================================================ */

export const COOKIE_NAME = "bh_admin";
export const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 hari

function secret(): string {
  return process.env.AUTH_SECRET || "dev-secret-bromo-hillside-ganti";
}

export function signSession(payload: { email: string }): string {
  const body = Buffer.from(
    JSON.stringify({ email: payload.email, exp: Date.now() + MAX_AGE_SECONDS * 1000 })
  ).toString("base64url");
  const sig = createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifySession(token: string | undefined): { email: string } | null {
  if (!token) return null;
  const dot = token.lastIndexOf(".");
  if (dot < 0) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = createHmac("sha256", secret()).update(body).digest("base64url");

  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (typeof payload.exp === "number" && payload.exp < Date.now()) return null;
    return { email: payload.email };
  } catch {
    return null;
  }
}

export async function verifyCredential(
  email: string,
  password: string
): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const sb = anonClient();
    const { error } = await sb.auth.signInWithPassword({ email, password });
    return !error;
  }
  const expectedEmail = process.env.ADMIN_EMAIL || "admin@bromohillside.com";
  const expectedPassword = process.env.ADMIN_PASSWORD || "bromo1234";
  return email === expectedEmail && password === expectedPassword;
}