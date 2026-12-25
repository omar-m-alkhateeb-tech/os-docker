import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash } from "node:crypto";
import { database } from "./db";

export const cookieName = process.env.DAFTARI_OS === "1" ? "daftari_os_session" : "daftari_session";
export function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}
export const currentUser = cache(async () => {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  const sql = database();
  const [user] =
    await sql`SELECT email FROM admin_user u JOIN sessions s ON s.user_id=u.id
 WHERE s.token_hash=${digest(token)} AND s.expires_at>now()`;
  return user ?? null;
});
export async function requireUser() {
  const user = await currentUser();
  if (!user) redirect("/login");
  return user;
}
