import { allCustomers } from "@/app/lib/data";
import { money } from "@/app/lib/format";
import { NewCustomer } from "@/app/ui/forms";
import { AddInvoice } from "@/app/ui/tables";
export const metadata = { title: "العملاء" };
export default async function Customers({
  searchParams,
}: {
  searchParams: Promise<{ added?: string }>;
}) {
  const [rows, params] = await Promise.all([allCustomers(), searchParams]);
  return (
    <>
      <div className="heading">
        <h1>العملاء</h1>
        <AddInvoice />
      </div>
      <div className="customerGrid">
        <section className="panel">
          {params.added === "1" && (
            <p className="success" role="status">
              تمت إضافة العميل.
            </p>
          )}
          {!rows.length ? (
            <p>أضف عميلك الأول لتبدأ بإصدار الفواتير.</p>
          ) : (
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th>العميل</th>
                    <th>الفواتير</th>
                    <th>المدفوع</th>
                    <th>المستحق</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <strong>{c.name}</strong>
                        <small dir="ltr">{c.email}</small>
                      </td>
                      <td>{c.total}</td>
                      <td>
                        <bdi>{money(c.paid)}</bdi>
                      </td>
                      <td>
                        <bdi>{money(c.pending)}</bdi>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className="panel">
          <h2>عميل جديد</h2>
          <NewCustomer />
        </section>
      </div>
    </>
  );
}
