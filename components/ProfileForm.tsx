"use client";

import { useActionState, useState } from "react";
import { saveProfile } from "@/app/actions";
import { COUNTRIES, GAMES, PLATFORMS } from "@/lib/catalog";
import type { Dict, Locale } from "@/lib/i18n";
import type { Profile } from "@/lib/session";
import { createClient } from "@/lib/supabase/client";

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const LIMITS = { avatars: 2 * 1024 * 1024, covers: 5 * 1024 * 1024 };

export function ProfileForm({ profile, t, locale, submit }: { profile: Profile; t: Dict; locale: Locale; submit: string }) {
  const [state, action, pending] = useActionState(saveProfile, {});
  const [paths, setPaths] = useState({ avatars: profile.avatar_path ?? "", covers: profile.cover_path ?? "" });
  const [uploading, setUploading] = useState(0);
  const [uploadError, setUploadError] = useState(false);
  // Controlled values survive React's automatic form reset after an action.
  const [values, setValues] = useState({
    username: profile.username ?? "",
    display_name: profile.display_name,
    bio: profile.bio,
    country: profile.country ?? "",
    favorite_games: profile.favorite_games,
    platforms: profile.platforms,
  });
  const regions = new Intl.DisplayNames([locale], { type: "region" });

  const set = (key: "username" | "display_name" | "bio" | "country", value: string) =>
    setValues((v) => ({ ...v, [key]: value }));
  const toggle = (key: "favorite_games" | "platforms", id: string) =>
    setValues((v) => ({ ...v, [key]: v[key].includes(id) ? v[key].filter((x) => x !== id) : [...v[key], id] }));

  async function upload(bucket: "avatars" | "covers", file: File | undefined) {
    if (!file) return;
    const ext = TYPES[file.type];
    if (!ext || file.size > LIMITS[bucket]) return setUploadError(true);
    setUploadError(false);
    setUploading((n) => n + 1);
    const path = `${profile.id}/${crypto.randomUUID()}.${ext}`;
    const { error } = await createClient().storage.from(bucket).upload(path, file, { contentType: file.type });
    setUploading((n) => n - 1);
    if (error) return setUploadError(true);
    setPaths((p) => ({ ...p, [bucket]: path }));
  }

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="avatar_path" value={paths.avatars} />
      <input type="hidden" name="cover_path" value={paths.covers} />

      <label className="block space-y-1">
        <span className="text-sm text-muted">{t.username}</span>
        <input className="input" dir="ltr" name="username" required minLength={3} maxLength={20}
          pattern="[A-Za-z0-9_]+" value={values.username} onChange={(e) => set("username", e.target.value)} />
        <span className="text-xs text-muted">{t.usernameHint}</span>
      </label>

      {(["avatars", "covers"] as const).map((bucket) => (
        <label key={bucket} className="block space-y-1">
          <span className="text-sm text-muted">{bucket === "avatars" ? t.avatar : t.cover}{paths[bucket] ? " ✓" : ""}</span>
          <input className="input" type="file" accept={Object.keys(TYPES).join(",")}
            onChange={(e) => upload(bucket, e.target.files?.[0])} />
        </label>
      ))}

      <label className="block space-y-1">
        <span className="text-sm text-muted">{t.displayName}</span>
        <input className="input" name="display_name" maxLength={40} value={values.display_name}
          onChange={(e) => set("display_name", e.target.value)} />
      </label>

      {([["favorite_games", t.games, GAMES], ["platforms", t.platforms, PLATFORMS]] as const).map(([key, title, options]) => (
        <fieldset key={key}>
          <legend className="mb-2 text-sm text-muted">{title}</legend>
          <div className="flex flex-wrap gap-2">
            {Object.entries(options).map(([id, label]) => (
              <label key={id} className="chip">
                <input type="checkbox" className="sr-only" name={key} value={id}
                  checked={values[key].includes(id)} onChange={() => toggle(key, id)} />
                <bdi>{label}</bdi>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <label className="block space-y-1">
        <span className="text-sm text-muted">{t.bio} ({values.bio.length}/200)</span>
        <textarea className="input" name="bio" rows={3} maxLength={200} dir="auto" value={values.bio}
          onChange={(e) => set("bio", e.target.value)} />
      </label>

      <label className="block space-y-1">
        <span className="text-sm text-muted">{t.country}</span>
        <select className="input" name="country" value={values.country} onChange={(e) => set("country", e.target.value)}>
          <option value="">{t.noCountry}</option>
          {COUNTRIES.map((c) => <option key={c} value={c}>{regions.of(c)}</option>)}
        </select>
      </label>

      {uploadError && <p role="alert" className="text-sm text-danger">{t.err_file}</p>}
      {state.error && <p role="alert" className="text-sm text-danger">{t[state.error]}</p>}
      {state.ok && <p role="status" className="text-sm text-success">{t[state.ok]}</p>}
      <button className="btn w-full" disabled={pending || uploading > 0}>
        {uploading > 0 ? t.uploading : pending ? t.pleaseWait : submit}
      </button>
    </form>
  );
}
