import Link from "next/link";
import { login } from "@/app/actions";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";
import { getLocale } from "@/lib/locale";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { t } = await getLocale();
  const { error } = await searchParams;
  return (
    <AuthShell title={t.login}>
      {error === "link" && <p role="alert" className="text-sm text-danger">{t.err_link}</p>}
      <AuthForm action={login} t={t} fields={["email", "password"]} submit={t.login} />
      <p className="text-sm"><Link className="text-electric" href="/forgot-password">{t.forgot}</Link></p>
      <p className="text-sm text-muted">{t.noAccount} <Link className="text-neon" href="/register">{t.register}</Link></p>
    </AuthShell>
  );
}
