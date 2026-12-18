import { cookies } from "next/headers";
import { COOKIE_NAME, verifySession } from "./auth";

/** Cek sesi admin dari cookie bertanda tangan (server-only). */
export async function requireAuth(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return verifySession(token) !== null;
}