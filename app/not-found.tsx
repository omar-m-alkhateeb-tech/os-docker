import Link from "next/link";
export default function NotFound() {
  return (
    <main className="container workspace">
      <h1>الصفحة غير موجودة</h1>
      <Link className="textLink" href="/dashboard">
        العودة إلى لوحة التحكم
      </Link>
    </main>
  );
}
