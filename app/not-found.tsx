import Link from "next/link";
import { getLocale } from "@/lib/locale";

export default async function NotFound() {
  const { t } = await getLocale();
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="mb-4 text-xl font-bold">{t.notFound}</h1>
      <Link className="btn" href="/">{t.home}</Link>
    </main>
  );
}
