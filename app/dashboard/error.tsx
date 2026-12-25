"use client";
import Link from "next/link";
export default function ErrorPage() {
  return (
    <section className="panel">
      <h1>تعذّر تحميل البيانات</h1>
      <p>تحقق من الاتصال بقاعدة البيانات، ثم أعد المحاولة.</p>
      <div className="buttons">
        <button className="primary" onClick={() => location.reload()}>
          إعادة المحاولة
        </button>
        <Link className="outline" href="/">
          الرئيسية
        </Link>
      </div>
    </section>
  );
}
