import Link from "next/link";
import { register } from "@/app/actions";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";
import { getLocale } from "@/lib/locale";

export default async function RegisterPage() {
  const { t } = await getLocale();
  return (
    <AuthShell title={t.register}>
      <AuthForm action={register} t={t} fields={["email", "newPassword"]} submit={t.register} />
      <p className="text-sm text-muted">{t.haveAccount} <Link className="text-neon" href="/login">{t.login}</Link></p>
    </AuthShell>
  );
}
