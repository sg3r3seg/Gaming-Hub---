import { setLocale } from "@/app/actions";
import type { Locale } from "@/lib/i18n";

export function LanguageSelector({ locale }: { locale: Locale }) {
  return (
    <form action={setLocale} className="flex gap-2">
      {([["he", "עברית"], ["en", "English"]] as const).map(([value, label]) => (
        <button
          key={value}
          name="locale"
          value={value}
          aria-pressed={locale === value}
          className="btn-ghost aria-pressed:border-neon aria-pressed:bg-neon/20"
        >
          {label}
        </button>
      ))}
    </form>
  );
}
