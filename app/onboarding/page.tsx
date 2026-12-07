import { redirect } from "next/navigation";
import { AuthShell } from "@/components/AuthShell";
import { ProfileForm } from "@/components/ProfileForm";
import { getLocale } from "@/lib/locale";
import { requireUser } from "@/lib/session";

export default async function OnboardingPage() {
  const { profile } = await requireUser();
  if (profile.username) redirect("/");
  const { t, locale } = await getLocale();
  return (
    <AuthShell title={t.onboarding}>
      <ProfileForm profile={profile} t={t} locale={locale} submit={t.finish} />
    </AuthShell>
  );
}
