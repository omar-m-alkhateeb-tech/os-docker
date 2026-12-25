import {
  ArrowLeft,
  ChartColumn,
  ReceiptText,
  Users,
  LogIn,
} from "lucide-react";
import Link from "next/link";
import { Brand, Landscape } from "./ui/brand";
import styles from "./home.module.css";

const features = [
  [ReceiptText, "إدارة الفواتير", "أنشئ فاتورة وعدّل حالتها عند الدفع."],
  [Users, "سجل العملاء", "اعرف ما دفعه كل عميل وما تبقّى عليه."],
  [ChartColumn, "تقرير الإيرادات", "قارن المبالغ المحصّلة خلال آخر ستة أشهر."],
] as const;
export default function Home() {
  return (
    <main className="container">
      <header className="publicHead">
        <Brand />
        <Link className="outline" href="/login">
          <LogIn size={18} />
          تسجيل الدخول
        </Link>
      </header>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <h1>
            فواتيرك وعملاؤك
            <br />
            في <span>دفتر واحد.</span>
          </h1>
          <p>
            نظّم فواتيرك، وتابع مستحقاتك، واعرف كم حصّلت من عملائك بالشيكل، من
            مكان واحد.
          </p>
          <Link className="primary" href="/dashboard">
            افتح دفتري <ArrowLeft size={20} />
          </Link>
        </div>
        <Landscape />
      </section>
      <section className={styles.features} aria-label="مزايا دفتري">
        {features.map(([Icon, title, copy]) => (
          <article key={title}>
            <div className={styles.icon}>
              <Icon size={24} />
            </div>
            <div>
              <h2>{title}</h2>
              <p>{copy}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
