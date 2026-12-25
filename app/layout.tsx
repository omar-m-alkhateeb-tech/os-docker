import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const vazir = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2",
      weight: "100 900",
    },
    {
      path: "../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-latin-wght-normal.woff2",
      weight: "100 900",
    },
  ],
  display: "swap",
});
export const metadata: Metadata = {
  title: { default: "دفتري | إدارة الفواتير والعملاء", template: "%s | دفتري" },
  description: "دفتر عربي لمتابعة فواتيرك ومدفوعات عملائك بالشيكل.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={vazir.className}>{children}</body>
    </html>
  );
}
