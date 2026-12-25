"use client";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Search } from "lucide-react";

export function SearchInvoices() {
  const params = useSearchParams();
  const path = usePathname();
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function update() {
    clearTimeout(timer.current);
    if (!form.current) return;
    const values = new FormData(form.current);
    const next = new URLSearchParams();
    for (const key of ["query", "status"]) {
      const value = String(values.get(key) ?? "").trim();
      if (value) next.set(key, value);
    }
    router.replace(path + (next.size ? "?" + next : ""), { scroll: false });
  }
  return (
    <form
      ref={form}
      className="filters"
      onSubmit={(e) => {
        e.preventDefault();
        update();
      }}
    >
      <div>
        <Search size={19} />
        <input
          type="search"
          name="query"
          aria-label="بحث في الفواتير"
          placeholder="ابحث بالاسم أو البريد أو رقم الفاتورة"
          maxLength={100}
          defaultValue={params.get("query") ?? ""}
          onChange={() => {
            clearTimeout(timer.current);
            timer.current = setTimeout(update, 300);
          }}
        />
      </div>
      <select
        name="status"
        aria-label="تصفية حسب الحالة"
        defaultValue={params.get("status") ?? ""}
        onChange={update}
      >
        <option value="">كل الحالات</option>
        <option value="paid">مدفوعة</option>
        <option value="pending">غير مدفوعة</option>
      </select>
    </form>
  );
}
