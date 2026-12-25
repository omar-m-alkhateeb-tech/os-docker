import Link from "next/link";
import { InvoiceForm } from "@/app/ui/forms";
import { allCustomers } from "@/app/lib/data";
import { today } from "@/app/lib/format";
export const metadata = { title: "فاتورة جديدة" };
export default async function NewInvoice() {
  const customers = await allCustomers();
  return (
    <section className="panel narrow">
      <h1>فاتورة جديدة</h1>
      {customers.length ? (
        <InvoiceForm customers={customers} date={today()} />
      ) : (
        <Link className="textLink" href="/dashboard/customers">
          أضف عميلًا أولًا لإنشاء فاتورة
        </Link>
      )}
    </section>
  );
}
