import postgres from "postgres";
import { hashPassword, verifyPassword } from "../app/lib/password.mjs";

const { DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD, SEED_DEMO } = process.env;
const email = ADMIN_EMAIL?.trim().toLowerCase();
if (
  !DATABASE_URL ||
  !email ||
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
  !ADMIN_PASSWORD ||
  ADMIN_PASSWORD.length < 12 ||
  ADMIN_PASSWORD.length > 128
) {
  throw Error(
    "Set DATABASE_URL, a valid ADMIN_EMAIL and ADMIN_PASSWORD (12 to 128 characters).",
  );
}
const db = postgres(DATABASE_URL, { max: 1, onnotice: () => {} });
try {
  await db.begin(async (sql) => {
    await sql`SELECT pg_advisory_xact_lock(81451)`;
    await sql`CREATE TABLE IF NOT EXISTS admin_user (
    id integer PRIMARY KEY CHECK(id=1), email text UNIQUE NOT NULL, password_hash text NOT NULL,
    failures integer NOT NULL DEFAULT 0, blocked_until timestamptz)`;
    await sql`CREATE TABLE IF NOT EXISTS sessions (
    token_hash text PRIMARY KEY, user_id integer NOT NULL REFERENCES admin_user(id),
    expires_at timestamptz NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS customers (
    id serial PRIMARY KEY, name varchar(80) NOT NULL, email varchar(160) UNIQUE NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS invoices (
    id serial PRIMARY KEY, customer_id integer NOT NULL REFERENCES customers(id),
    amount integer NOT NULL CHECK (amount>0), status text NOT NULL CHECK (status IN ('paid','pending')),
    issued date NOT NULL DEFAULT CURRENT_DATE)`;
    await sql`CREATE INDEX IF NOT EXISTS invoice_dates ON invoices(issued DESC,id DESC)`;
    const [admin] = await sql`SELECT * FROM admin_user WHERE id=1`;
    if (
      !admin ||
      admin.email !== email ||
      !(await verifyPassword(ADMIN_PASSWORD, admin.password_hash))
    ) {
      const hash = await hashPassword(ADMIN_PASSWORD);
      await sql`INSERT INTO admin_user(id,email,password_hash) VALUES(1,${email},${hash})
      ON CONFLICT(id) DO UPDATE SET email=excluded.email,password_hash=excluded.password_hash,failures=0,blocked_until=null`;
      await sql`DELETE FROM sessions`;
    }
    await sql`DELETE FROM sessions WHERE expires_at<=now()`;
    // لا نعيد إدراج الفواتير التي حذفها المستخدم عند إعادة تشغيل الموقع.
    if (!admin && SEED_DEMO === "true") {
      const names = [
        "مكتبة الندى",
        "محمصة البن",
        "أستوديو لون",
        "مخبز السنابل",
        "دار الحرف",
        "مشتل الزيتون",
        "خزف الخليل",
        "مطبعة الفجر",
      ];
      const customers =
        await sql`INSERT INTO customers ${sql(names.map((name, i) => ({ name, email: "shop" + (i + 1) + "@example.com" })))} RETURNING id`;
      for (let i = 0; i < 24; i++) {
        const amount =
          [480, 725, 215, 340, 590, 870, 125, 980, 285, 690, 410, 520][i % 12] *
          100;
        const status = [1, 3, 8, 10, 16, 19].includes(i) ? "pending" : "paid";
        await sql`INSERT INTO invoices(customer_id,amount,status,issued)
        VALUES(${customers[i % 8].id},${amount},${status},CURRENT_DATE - ${i * 7}::int)`;
      }
    }
  });
  console.log("Database ready.");
} finally {
  await db.end();
}
