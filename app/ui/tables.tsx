import Link from "next/link";
import { Pencil, Plus, Check, Clock3 } from "lucide-react";
import type { Invoice } from "@/app/lib/data";
import { money } from "@/app/lib/format";
import { DeleteButton } from "./forms";

export function AddInvoice() {
  return (
    <Link className="primary" href="/dashboard/invoices/new">
      <Plus size={18} />
      فاتورة جديدة
    </Link>
  );
}
export function InvoiceTable({
  rows,
  mini = false,
}: {
  rows: Invoice[];
  mini?: boolean;
}) {
  if (!rows.length) return <p className="empty">لا توجد فواتير لعرضها.</p>;
  return (
    <div className="scroll">
      <table className={mini ? "mini" : ""}>
        <thead>
          <tr>
            {!mini && <th>الرقم</th>}
            <th>العميل</th>
            {!mini && <th>تاريخ الإصدار</th>}
            <th>المبلغ</th>
            <th>الحالة</th>
            {!mini && <th>إجراءات</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {!mini && <td>#{row.id}</td>}
              <td>
                <strong>{row.name}</strong>
                {!mini && <small dir="ltr">{row.email}</small>}
              </td>
              {!mini && (
                <td>
                  <bdi>{row.issued}</bdi>
                </td>
              )}
              <td>
                <bdi>{money(row.amount)}</bdi>
              </td>
              <td>
                {row.status === "paid" ? (
                  <span className="badge paid">
                    <Check size={14} />
                    مدفوعة
                  </span>
                ) : (
                  <span className="badge pending">
                    <Clock3 size={14} />
                    غير مدفوعة
                  </span>
                )}
              </td>
              {!mini && (
                <td>
                  <div className="buttons">
                    <Link
                      className="iconBtn"
                      href={"/dashboard/invoices/" + row.id + "/edit"}
                      aria-label={"تعديل الفاتورة " + row.id}
                    >
                      <Pencil size={17} />
                    </Link>
                    <DeleteButton id={row.id} />
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
