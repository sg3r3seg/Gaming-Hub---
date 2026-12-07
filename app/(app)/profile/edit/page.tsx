import { ProfileForm } from "@/components/ProfileForm";
import { getLocale } from "@/lib/locale";
import { requireUser } from "@/lib/session";

export default async function EditProfilePage() {
  const { profile } = await requireUser();
  const { t, locale } = await getLocale();
  return (
    <section className="card space-y-5">
      <h1 className="text-2xl font-bold">{t.editProfile}</h1>
      <ProfileForm profile={profile} t={t} locale={locale} submit={t.save} />
    </section>
  );
}
