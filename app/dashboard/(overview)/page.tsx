import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Wallet, Clock3, Users, ReceiptText } from "lucide-react";
import { invoices, monthlyRevenue, totals } from "@/app/lib/data";
import { months, money } from "@/app/lib/format";
import { InvoiceTable, AddInvoice } from "@/app/ui/tables";
import { Skeleton } from "../loading";

export const metadata = { title: "نظرة عامة" };

async function Cards() {
  const stats = await totals();
  const cards = [
    ["المبالغ المحصّلة", money(stats.paid), Wallet],
    ["المبالغ المستحقة", money(stats.pending), Clock3],
    ["عدد الفواتير", stats.invoices, ReceiptText],
    ["عدد العملاء", stats.customers, Users],
  ] as const;
  return (
    <section className="cards">
      {cards.map(([label, value, Icon]) => (
        <article key={label}>
          <div>
            <Icon size={20} />
            {label}
          </div>
          <bdi>{value}</bdi>
        </article>
      ))}
    </section>
  );
}
async function Chart() {
  const data = await monthlyRevenue();
  const max = Math.max(1, ...data.map((row) => Number(row.total)));
  return (
    <section className="panel">
      <h2>الإيرادات الشهرية</h2>
      <p>إجمالي الفواتير المدفوعة حسب شهر الإصدار بالشيكل</p>
      <div className="chart">
        {data.map((row) => (
          <div key={row.month}>
            <bdi>{(Number(row.total) / 100).toLocaleString("en-US")}</bdi>
            <span style={{ height: (Number(row.total) / max) * 72 + "%" }} />
            <small>{months[row.month - 1]}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
async function Recent() {
  const { rows } = await invoices("", "", 1, 5);
  return (
    <section className="panel">
      <div className="heading">
        <h2>أحدث الفواتير</h2>
        <Link href="/dashboard/invoices" className="textLink">
          عرض الكل <ArrowLeft size={16} />
        </Link>
      </div>
      <InvoiceTable rows={rows} mini />
    </section>
  );
}
export default function Dashboard() {
  return (
    <>
      <div className="heading">
        <h1>نظرة عامة</h1>
        <AddInvoice />
      </div>
      <Suspense fallback={<Skeleton />}>
        <Cards />
      </Suspense>
      <div className="columns">
        <Suspense fallback={<Skeleton />}>
          <Chart />
        </Suspense>
        <Suspense fallback={<Skeleton />}>
          <Recent />
        </Suspense>
      </div>
    </>
  );
}
