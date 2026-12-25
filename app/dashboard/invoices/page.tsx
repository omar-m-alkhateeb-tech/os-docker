import Link from "next/link";
import { Suspense } from "react";
import { invoices } from "@/app/lib/data";
import { validId } from "@/app/lib/validation.mjs";
import { AddInvoice, InvoiceTable } from "@/app/ui/tables";
import { SearchInvoices } from "@/app/ui/search";
import { Skeleton } from "../loading";
export const metadata = { title: "الفواتير" };
type Filter = { query: string; status: string; page: number };

async function Results({ query, status, page }: Filter) {
  const { rows, current, pages } = await invoices(query, status, page);
  const link = (n: number) => ({
    pathname: "/dashboard/invoices",
    query: { query, status, page: n },
  });
  return (
    <>
      <InvoiceTable rows={rows} />
      {pages > 1 && (
        <nav className="pagination" aria-label="صفحات الفواتير">
          {current > 1 && <Link href={link(current - 1)}>السابق</Link>}
          <span>
            صفحة {current} من {pages}
          </span>
          {current < pages && <Link href={link(current + 1)}>التالي</Link>}
        </nav>
      )}
    </>
  );
}
export default async function InvoicesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = String(params.query ?? "")
    .trim()
    .slice(0, 100);
  const status =
    params.status === "paid" || params.status === "pending"
      ? params.status
      : "";
  const page = validId(params.page) ?? 1;
  return (
    <>
      <div className="heading">
        <h1>الفواتير</h1>
        <AddInvoice />
      </div>
      <div className="panel">
        <SearchInvoices />
        <Suspense
          key={JSON.stringify([query, status, page])}
          fallback={<Skeleton />}
        >
          <Results query={query} status={status} page={page} />
        </Suspense>
      </div>
    </>
  );
}
