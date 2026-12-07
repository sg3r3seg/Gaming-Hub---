import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";

export type Profile = {
  id: string;
  username: string | null;
  display_name: string;
  bio: string;
  avatar_path: string | null;
  cover_path: string | null;
  favorite_games: string[];
  platforms: string[];
  country: string | null;
  created_at: string;
};

/** Verifies the user with the auth server. Never trusts client-provided ids. */
export async function requireUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile, error } = await supabase
    .from("profiles").select("*").eq("id", user.id).single<Profile>();
  if (error || !profile) throw new Error("Profile could not be loaded");
  return { supabase, user, profile };
}

export const mediaUrl = (bucket: "avatars" | "covers", path: string | null) =>
  path ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}` : null;
