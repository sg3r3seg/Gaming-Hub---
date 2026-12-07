import { redirect } from "next/navigation";
import { Nav } from "@/components/Nav";
import { getLocale } from "@/lib/locale";
import { requireUser } from "@/lib/session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireUser();
  if (!profile.username) redirect("/onboarding");
  const { t } = await getLocale();
  return (
    <>
      <Nav t={t} username={profile.username} />
      <main className="mx-auto max-w-2xl space-y-5 p-4 pb-28 md:ms-60 md:p-8 lg:mx-auto">{children}</main>
    </>
  );
}
