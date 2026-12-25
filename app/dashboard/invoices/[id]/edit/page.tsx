import { notFound } from "next/navigation";
import { InvoiceForm } from "@/app/ui/forms";
import { getInvoice, allCustomers } from "@/app/lib/data";
import { validId } from "@/app/lib/validation.mjs";
export const metadata = { title: "تعديل الفاتورة" };
export default async function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = validId((await params).id);
  if (!id) notFound();
  const [invoice, customers] = await Promise.all([
    getInvoice(id),
    allCustomers(),
  ]);
  if (!invoice) notFound();
  return (
    <section className="panel narrow">
      <h1>تعديل الفاتورة رقم {id}</h1>
      <InvoiceForm
        invoice={invoice}
        customers={customers}
        date={invoice.issued}
      />
    </section>
  );
}
