import { LogOut, Pencil } from "lucide-react";
import Link from "next/link";
import { logout } from "@/app/actions";
import { LanguageSelector } from "@/components/LanguageSelector";
import { getLocale } from "@/lib/locale";

export default async function SettingsPage() {
  const { t, locale } = await getLocale();
  return (
    <>
      <h1 className="text-2xl font-bold">{t.settings}</h1>
      <section className="card space-y-3">
        <h2 className="font-bold">{t.language}</h2>
        <LanguageSelector locale={locale} />
      </section>
      <section className="card flex flex-wrap gap-3">
        <Link href="/profile/edit" className="btn-ghost"><Pencil size={16} aria-hidden />{t.editProfile}</Link>
        <form action={logout}>
          <button className="btn-ghost text-danger"><LogOut size={16} aria-hidden />{t.logout}</button>
        </form>
      </section>
    </>
  );
}
