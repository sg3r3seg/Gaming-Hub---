import { resetPassword } from "@/app/actions";
import { AuthForm } from "@/components/AuthForm";
import { AuthShell } from "@/components/AuthShell";
import { getLocale } from "@/lib/locale";
import { requireUser } from "@/lib/session";

export default async function ResetPasswordPage() {
  await requireUser();
  const { t } = await getLocale();
  return (
    <AuthShell title={t.resetTitle}>
      <AuthForm action={resetPassword} t={t} fields={["newPassword"]} submit={t.save} />
    </AuthShell>
  );
}
