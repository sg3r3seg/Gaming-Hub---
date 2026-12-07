import { cookies } from "next/headers";
import { dictionaries, type Locale } from "./i18n";

export async function getLocale() {
  const locale: Locale = (await cookies()).get("locale")?.value === "en" ? "en" : "he";
  return { locale, t: dictionaries[locale] };
}
