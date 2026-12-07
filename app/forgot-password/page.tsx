import Link from "next/link";
import { forgotPassword } from "@/app/actions";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";
import { getLocale } from "@/lib/locale";

export default async function ForgotPasswordPage() {
  const { t } = await getLocale();
  return (
    <AuthShell title={t.forgot}>
      <AuthForm action={forgotPassword} t={t} fields={["email"]} submit={t.sendLink} />
      <p className="text-sm"><Link className="text-electric" href="/login">{t.login}</Link></p>
    </AuthShell>
  );
}
