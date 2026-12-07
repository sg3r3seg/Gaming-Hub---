"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/actions";
import type { Dict } from "@/lib/i18n";

type Props = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  t: Dict;
  fields: ("email" | "password" | "newPassword")[];
  submit: string;
};

export function AuthForm({ action, t, fields, submit }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="space-y-4">
      {fields.map((field) => (
        <label key={field} className="block space-y-1">
          <span className="text-sm text-muted">{t[field]}</span>
          <input
            className="input"
            dir="ltr"
            required
            name={field === "email" ? "email" : "password"}
            type={field === "email" ? "email" : "password"}
            autoComplete={field === "email" ? "email" : field === "password" ? "current-password" : "new-password"}
            minLength={field === "newPassword" ? 8 : undefined}
          />
          {field === "newPassword" && <span className="text-xs text-muted">{t.passwordHint}</span>}
        </label>
      ))}
      {state.error && <p role="alert" className="text-sm text-danger">{t[state.error]}</p>}
      {state.ok && <p role="status" className="text-sm text-success">{t[state.ok]}</p>}
      <button className="btn w-full" disabled={pending}>{pending ? t.pleaseWait : submit}</button>
    </form>
  );
}
