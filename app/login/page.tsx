import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { redirect } from "next/navigation";
import { currentUser } from "@/app/lib/auth";
import { Brand, Landscape } from "@/app/ui/brand";
import { LoginForm } from "@/app/ui/forms";
export const metadata = { title: "تسجيل الدخول" };
export default async function LoginPage() {
  if (await currentUser()) redirect("/dashboard");
  return (
    <main className="container">
      <header className="publicHead">
        <Brand />
        <Link className="textLink" href="/">
          <ArrowRight size={18} />
          الرئيسية
        </Link>
      </header>
      <section className="loginGrid">
        <div>
          <h1>تسجيل الدخول</h1>
          <p>أدخل بيانات حسابك للوصول إلى دفتري.</p>
          <LoginForm />
        </div>
        <Landscape />
      </section>
    </main>
  );
}
