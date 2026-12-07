import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import { dirOf } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import "./globals.css";

const heebo = Heebo({ subsets: ["hebrew", "latin"], variable: "--font-heebo" });

export const metadata: Metadata = {
  title: "GAMING HUB – קהילת הגיימרים בישראל",
  description: "הבית של הגיימרים בישראל",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale } = await getLocale();
  return (
    <html lang={locale} dir={dirOf(locale)} className={heebo.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
