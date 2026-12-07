import { LanguageSelector } from "./LanguageSelector";
import { getLocale } from "@/lib/locale";

export async function AuthShell({ title, children }: { title: string; children: React.ReactNode }) {
  const { locale, t } = await getLocale();
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 p-5">
      <header className="text-center">
        <p className="brand text-4xl">GAMING HUB</p>
        <p className="text-muted">{t.tagline}</p>
      </header>
      <section className="card space-y-5">
        <h1 className="text-2xl font-bold">{title}</h1>
        {children}
      </section>
      <div className="flex justify-center"><LanguageSelector locale={locale} /></div>
    </main>
  );
}
