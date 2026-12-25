import { LogOut } from "lucide-react";
import { Brand } from "@/app/ui/brand";
import { Nav } from "@/app/ui/nav";
import { requireUser } from "@/app/lib/auth";
import { logout } from "@/app/lib/actions";
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  return (
    <>
      <header className="topbar">
        <div className="container bar">
          <Brand />
          <Nav showSystem={process.env.DAFTARI_OS === "1"} />
          <form action={logout}>
            <button className="outline" title={user.email}>
              <LogOut size={17} />
              خروج
            </button>
          </form>
        </div>
      </header>
      <main className="container workspace">{children}</main>
    </>
  );
}
