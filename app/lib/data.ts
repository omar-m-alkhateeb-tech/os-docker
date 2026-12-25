import "server-only";
import { requireUser } from "./auth";
import { database } from "./db";

export type Invoice = {
  id: number;
  customer_id: number;
  name: string;
  email: string;
  amount: number;
  issued: string;
  status: "paid" | "pending";
};
export type Customer = {
  id: number;
  name: string;
  email: string;
  paid: string;
  pending: string;
  total: number;
};

export async function totals() {
  await requireUser();
  const sql = database();
  const [row] =
    await sql`SELECT count(*) AS invoices, (SELECT count(*) FROM customers) AS customers,
 COALESCE(sum(amount) FILTER(WHERE status='paid'),0) AS paid,
 COALESCE(sum(amount) FILTER(WHERE status='pending'),0) AS pending FROM invoices`;
  return row;
}

export async function monthlyRevenue() {
  await requireUser();
  const sql = database();
  return sql<{ month: number; total: string }[]>`
 WITH months AS (SELECT generate_series(date_trunc('month',CURRENT_DATE)-interval '5 months',
 date_trunc('month',CURRENT_DATE),interval '1 month') AS start_date)
 SELECT extract(month FROM start_date)::int AS month, COALESCE(sum(i.amount),0) AS total
 FROM months LEFT JOIN invoices i ON i.issued>=start_date AND i.issued<start_date+interval '1 month'
 AND i.status='paid' GROUP BY start_date ORDER BY start_date`;
}

export async function allCustomers() {
  await requireUser();
  const sql = database();
  return sql<Customer[]>`SELECT c.*,count(i.id)::int AS total,
 COALESCE(sum(amount) FILTER(WHERE status='paid'),0) AS paid,
 COALESCE(sum(amount) FILTER(WHERE status='pending'),0) AS pending
 FROM customers c LEFT JOIN invoices i ON i.customer_id=c.id GROUP BY c.id ORDER BY c.id DESC`;
}

export async function getInvoice(id: number) {
  await requireUser();
  const sql = database();
  const [row] = await sql<
    Invoice[]
  >`SELECT i.*,i.issued::text AS issued,c.name,c.email
 FROM invoices i JOIN customers c ON i.customer_id=c.id WHERE i.id=${id}`;
  return row;
}

export async function invoices(query = "", status = "", page = 1, size = 6) {
  await requireUser();
  const sql = database();
  const pattern = "%" + query.replace(/[\\%_]/g, "\\$&") + "%";
  const condition = sql`FROM invoices i JOIN customers c ON c.id=i.customer_id
 WHERE (c.name ILIKE ${pattern} OR c.email ILIKE ${pattern} OR i.id::text ILIKE ${pattern})
 AND (${status}::text='' OR i.status=${status})`;
  const [count] = await sql`SELECT count(*) AS total ${condition}`;
  const pages = Math.max(1, Math.ceil(Number(count.total) / size));
  const current = Math.min(page, pages);
  const rows = await sql<
    Invoice[]
  >`SELECT i.id,i.customer_id,i.amount,i.status,i.issued::text AS issued,c.name,c.email
 ${condition} ORDER BY i.issued DESC,i.id DESC LIMIT ${size} OFFSET ${(current - 1) * size}`;
  return { rows, pages, current };
}
