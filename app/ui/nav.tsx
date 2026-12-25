"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, LayoutDashboard, ReceiptText, Users } from "lucide-react";
const links = [
  ["/dashboard", "نظرة عامة", LayoutDashboard],
  ["/dashboard/invoices", "الفواتير", ReceiptText],
  ["/dashboard/customers", "العملاء", Users],
] as const;
export function Nav({ showSystem }: { showSystem: boolean }) {
  const path = usePathname();
  return (
    <nav aria-label="التنقل الرئيسي">
      {links.map(([href, label, Icon]) => {
        const active =
          href === "/dashboard" ? path === href : path.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
          >
            <Icon size={18} />
            {label}
          </Link>
        );
      })}
      {showSystem && (
        <Link
          href="/dashboard/system"
          prefetch={false}
          aria-current={path === "/dashboard/system" ? "page" : undefined}
        >
          <Activity size={18} />
          النظام
        </Link>
      )}
    </nav>
  );
}
