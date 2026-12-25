import { Activity, Cpu, MemoryStick, Timer, RefreshCw } from "lucide-react";
import { notFound } from "next/navigation";
import { requireUser } from "@/app/lib/auth";
import { sampleProcess } from "@/app/lib/metrics.mjs";

export const metadata = { title: "مراقبة النظام" };
export const dynamic = "force-dynamic";

export default async function SystemPage() {
  if (process.env.DAFTARI_OS !== "1") notFound();
  await requireUser();
  const sample = await sampleProcess();
  const cards = [
    ["استخدام المعالج", sample.cpu, Cpu],
    ["الذاكرة المقيمة", sample.memory, MemoryStick],
    ["مدة التشغيل", sample.uptime, Timer],
    ["رقم العملية", sample.pid, Activity],
  ] as const;
  return (
    <>
      <div className="heading">
        <h1>مراقبة النظام</h1>
        <form action="/dashboard/system" method="get">
          <button className="outline"><RefreshCw size={16} /> تحديث</button>
        </form>
      </div>
      <section className="cards" aria-label="قراءات عملية خادم Next.js">
        {cards.map(([label, value, Icon]) => (
          <article key={label}>
            <div><Icon size={19} />{label}</div>
            <bdi dir="ltr">{value}</bdi>
          </article>
        ))}
      </section>
      <div className="columns">
        <section className="panel">
          <h2>ماذا تقيس الأرقام؟</h2>
          <p>تخصّ القراءات عملية خادم Next.js وحدها. نقيس وقت المعالج خلال نصف ثانية، وتعني نسبة 100% استخدام نواة كاملة. تشمل ذاكرة RSS الصفحات الموجودة في الذاكرة الفعلية.</p>
          <p>تظهر مدة تشغيل العملية بالساعات والدقائق والثواني. اضغط «تحديث» لأخذ عيّنة جديدة.</p>
        </section>
        <section className="panel">
          <h2>جرّب إعادة تشغيل الخادم</h2>
          <p>أضف فاتورة، ثم نفّذ الأمر التالي في مجلد المشروع وانتظر بضع ثوانٍ.</p>
          <pre dir="ltr"><code>npm run os:restart</code></pre>
          <p>حدّث الصفحة ولاحظ مدة التشغيل الجديدة. ارجع إلى الفواتير لتتأكد أن قاعدة البيانات احتفظت بالفاتورة.</p>
        </section>
      </div>
    </>
  );
}
