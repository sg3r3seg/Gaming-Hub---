"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Dict } from "@/lib/i18n";
import { requireUser } from "@/lib/session";
import { createClient } from "@/lib/supabase/server";
import { isEmail, isStrongPassword, parseProfile } from "@/lib/validation";

export type FormState = { error?: keyof Dict; ok?: keyof Dict };

const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const read = (form: FormData, key: string) => String(form.get(key) ?? "");

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const email = read(form, "email").trim();
  const password = read(form, "password");
  if (!isEmail(email) || !password) return { error: "err_credentials" };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.status === 429 ? "err_rate" : "err_credentials" };
  redirect("/");
}

export async function register(_: FormState, form: FormData): Promise<FormState> {
  const email = read(form, "email").trim();
  const password = read(form, "password");
  if (!isEmail(email)) return { error: "err_email" };
  if (!isStrongPassword(password)) return { error: "err_password" };

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${siteUrl()}/auth/confirm?next=/onboarding` },
  });
  if (error) return { error: error.status === 429 ? "err_rate" : "err_generic" };
  return { ok: "ok_checkEmail" };
}

export async function forgotPassword(_: FormState, form: FormData): Promise<FormState> {
  const email = read(form, "email").trim();
  if (!isEmail(email)) return { error: "err_email" };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl()}/auth/confirm?next=/reset-password`,
  });
  if (error?.status === 429) return { error: "err_rate" };
  // Same answer whether or not the address exists.
  return { ok: "ok_checkEmail" };
}

export async function resetPassword(_: FormState, form: FormData): Promise<FormState> {
  const password = read(form, "password");
  if (!isStrongPassword(password)) return { error: "err_password" };

  const { supabase } = await requireUser();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "err_generic" };
  redirect("/");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function saveProfile(_: FormState, form: FormData): Promise<FormState> {
  const { supabase, user, profile } = await requireUser();
  const parsed = parseProfile(form, user.id);
  if ("error" in parsed) return { error: `err_${parsed.error}` };

  const { error } = await supabase.from("profiles").update(parsed.data).eq("id", user.id);
  if (error) return { error: error.code === "23505" ? "err_taken" : "err_generic" };

  // Remove replaced images. Storage policies limit this to the user's own folder.
  if (profile.avatar_path && profile.avatar_path !== parsed.data.avatar_path) {
    await supabase.storage.from("avatars").remove([profile.avatar_path]);
  }
  if (profile.cover_path && profile.cover_path !== parsed.data.cover_path) {
    await supabase.storage.from("covers").remove([profile.cover_path]);
  }

  if (!profile.username) redirect("/");
  return { ok: "ok_saved" };
}

export async function setLocale(form: FormData) {
  const locale = form.get("locale") === "en" ? "en" : "he";
  (await cookies()).set("locale", locale, { path: "/", maxAge: 31536000, sameSite: "lax" });
}
