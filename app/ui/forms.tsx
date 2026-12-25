"use client";
import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Plus, Trash2, Check } from "lucide-react";
import {
  login,
  addCustomer,
  saveInvoice,
  deleteInvoice,
} from "@/app/lib/actions";
import type { Customer, Invoice } from "@/app/lib/data";

function ErrorText({ message }: { message: string }) {
  return message ? (
    <p className="error" role="alert">
      {message}
    </p>
  ) : null;
}
export function LoginForm() {
  const [error, action, busy] = useActionState(login, "");
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="stack">
      <label>
        البريد الإلكتروني
        <input
          type="email"
          dir="ltr"
          name="email"
          required
          autoComplete="username"
          placeholder="name@example.com"
        />
      </label>
      <label>
        كلمة المرور
        <span className="password">
          <input
            type={show ? "text" : "password"}
            dir="ltr"
            name="password"
            required
            maxLength={128}
            autoComplete="current-password"
            placeholder="••••••••••••"
          />
          <button
            type="button"
            aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
            onClick={() => setShow(!show)}
          >
            {show ? <EyeOff /> : <Eye />}
          </button>
        </span>
      </label>
      <ErrorText message={error} />
      <button disabled={busy} className="primary">
        {busy ? "جارٍ التحقق…" : "تسجيل الدخول"} <ArrowLeft size={19} />
      </button>
    </form>
  );
}

export function NewCustomer() {
  const [error, action, busy] = useActionState(addCustomer, "");
  return (
    <form className="stack" action={action}>
      <label>
        اسم العميل
        <input
          name="name"
          required
          maxLength={80}
          placeholder="اسم الشخص أو المتجر"
        />
      </label>
      <label>
        البريد الإلكتروني
        <input
          dir="ltr"
          name="email"
          type="email"
          maxLength={160}
          required
          placeholder="name@example.com"
        />
      </label>
      <ErrorText message={error} />
      <button className="primary" disabled={busy}>
        <Plus size={18} />
        إضافة العميل
      </button>
    </form>
  );
}

export function InvoiceForm({
  customers,
  invoice,
  date,
}: {
  customers: Customer[];
  invoice?: Invoice;
  date: string;
}) {
  const [error, action, busy] = useActionState(
    saveInvoice.bind(null, invoice?.id ?? null),
    "",
  );
  return (
    <form action={action} className="stack">
      <label>
        العميل
        <select
          name="customer"
          required
          defaultValue={invoice?.customer_id ?? ""}
        >
          <option value="" disabled>
            اختر العميل
          </option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} • {c.email}
            </option>
          ))}
        </select>
      </label>
      <div className="fields">
        <label>
          المبلغ بالشيكل (₪)
          <input
            dir="ltr"
            name="amount"
            type="number"
            step="0.01"
            min="0.01"
            max="9999999.99"
            defaultValue={invoice ? (invoice.amount / 100).toFixed(2) : ""}
            required
            placeholder="0.00"
          />
        </label>
        <label>
          تاريخ الإصدار
          <input
            name="date"
            type="date"
            dir="ltr"
            defaultValue={invoice?.issued ?? date}
            required
          />
        </label>
      </div>
      <label>
        حالة الفاتورة
        <select name="status" defaultValue={invoice?.status ?? "pending"}>
          <option value="pending">غير مدفوعة</option>
          <option value="paid">مدفوعة</option>
        </select>
      </label>
      <ErrorText message={error} />
      <div className="buttons">
        <button className="primary" disabled={busy}>
          <Check size={18} />
          حفظ الفاتورة
        </button>
        <Link className="outline" href="/dashboard/invoices">
          إلغاء
        </Link>
      </div>
    </form>
  );
}

export function DeleteButton({ id }: { id: number }) {
  return (
    <form
      action={deleteInvoice.bind(null, id)}
      onSubmit={(e) => {
        if (!window.confirm("هل تريد حذف الفاتورة رقم " + id + " نهائيًا؟"))
          e.preventDefault();
      }}
    >
      <button className="delete iconBtn" aria-label={"حذف الفاتورة " + id}>
        <Trash2 size={17} />
      </button>
    </form>
  );
}
