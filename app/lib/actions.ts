"use server";
import { cookies } from "next/headers";
import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { verifyPassword } from "./password.mjs";
import { cookieName, digest, requireUser } from "./auth";
import { database } from "./db";
import { parseAmount, validId, validDate } from "./validation.mjs";

export async function login(previous: string, data: FormData) {
  const sql = database();
  const email = String(data.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(data.get("password") ?? "");
  const failure = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  if (!email || !password || password.length > 128) return failure;
  const [user] =
    await sql`SELECT *,blocked_until>now() AS blocked FROM admin_user WHERE id=1`;
  if (!user) return "لم يُهيّأ الحساب بعد.";
  if (user.blocked)
    return "توقفت محاولات الدخول مؤقتًا. أعد المحاولة بعد خمس دقائق.";
  const ok = await verifyPassword(password, user.password_hash);
  if (email !== user.email || !ok) {
    if (email === user.email)
      await sql`UPDATE admin_user SET
    blocked_until=CASE WHEN failures>=4 THEN now()+interval '5 minutes' ELSE null END,
    failures=(failures+1)%5 WHERE id=1`;
    return failure;
  }
  const token = randomBytes(32).toString("hex");
  await sql.begin(async (tx) => {
    await tx`UPDATE admin_user SET failures=0,blocked_until=null WHERE id=1`;
    await tx`DELETE FROM sessions WHERE expires_at<=now()`;
    await tx`INSERT INTO sessions VALUES(${digest(token)},1,now()+interval '8 hours')`;
  });
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 28800,
    path: "/",
  });
  redirect("/dashboard");
}
export async function logout() {
  const sql = database();
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) await sql`DELETE FROM sessions WHERE token_hash=${digest(token)}`;
  jar.delete(cookieName);
  redirect("/login");
}

export async function addCustomer(previous: string, data: FormData) {
  const sql = database();
  await requireUser();
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (
    !name ||
    name.length > 80 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 160
  )
    return "تحقق من الاسم والبريد الإلكتروني.";
  const rows =
    await sql`INSERT INTO customers(name,email) VALUES(${name},${email}) ON CONFLICT(email) DO NOTHING RETURNING id`;
  if (!rows.length) return "يوجد عميل بهذا البريد الإلكتروني.";
  revalidatePath("/dashboard", "layout");
  redirect("/dashboard/customers?added=1");
}

export async function saveInvoice(
  id: number | null,
  previous: string,
  data: FormData,
) {
  const sql = database();
  await requireUser();
  const customer = validId(data.get("customer"));
  const amount = parseAmount(data.get("amount"));
  const status = String(data.get("status"));
  const date = String(data.get("date"));
  if (
    !customer ||
    !amount ||
    !validDate(date) ||
    !["paid", "pending"].includes(status)
  )
    return "راجع العميل والمبلغ والتاريخ وحالة الفاتورة.";
  const [exists] = await sql`SELECT id FROM customers WHERE id=${customer}`;
  if (!exists) return "اختر عميلًا مسجلًا.";
  if (id === null) {
    await sql`INSERT INTO invoices (customer_id,amount,status,issued) VALUES(${customer},${amount},${status},${date})`;
  } else {
    const updated =
      await sql`UPDATE invoices SET customer_id=${customer},amount=${amount},status=${status},issued=${date} WHERE id=${id} RETURNING id`;
    if (!updated.length) return "لم تعد الفاتورة موجودة.";
  }
  revalidatePath("/dashboard", "layout");
  redirect("/dashboard/invoices");
}

export async function deleteInvoice(id: number) {
  const sql = database();
  await requireUser();
  await sql`DELETE FROM invoices WHERE id=${id}`;
  revalidatePath("/dashboard", "layout");
}
