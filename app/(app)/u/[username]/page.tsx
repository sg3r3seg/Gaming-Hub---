import { Pencil } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar } from "@/components/Avatar";
import { GAMES, PLATFORMS } from "@/lib/catalog";
import { getLocale } from "@/lib/locale";
import { mediaUrl, requireUser, type Profile } from "@/lib/session";
import { isUsername, normalizeUsername } from "@/lib/validation";

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const username = normalizeUsername((await params).username);
  if (!isUsername(username)) notFound();
  const { supabase, user } = await requireUser();
  const { data: p } = await supabase.from("profiles").select("*").eq("username", username).maybeSingle<Profile>();
  if (!p) notFound();
  const { t, locale } = await getLocale();
  const cover = mediaUrl("covers", p.cover_path);

  return (
    <article className="card overflow-hidden p-0">
      <div className="h-36 bg-linear-to-br from-neon/50 to-electric/50 bg-cover bg-center sm:h-48"
        style={cover ? { backgroundImage: `url("${cover}")` } : undefined} />
      <div className="space-y-4 p-5">
        <div className="-mt-14 flex items-end justify-between">
          <Avatar url={mediaUrl("avatars", p.avatar_path)} name={username} size={96} />
          {p.id === user.id && (
            <Link href="/profile/edit" className="btn-ghost"><Pencil size={16} aria-hidden />{t.editProfile}</Link>
          )}
        </div>
        <header>
          <h1 className="text-2xl font-bold"><bdi>{p.display_name || username}</bdi></h1>
          <p className="text-muted"><span dir="ltr">@{username}</span></p>
        </header>
        {p.bio && <p dir="auto" className="whitespace-pre-line">{p.bio}</p>}
        {([[t.games, p.favorite_games, GAMES], [t.platforms, p.platforms, PLATFORMS]] as const).map(
          ([title, ids, labels]) => ids.length > 0 && (
            <section key={title}>
              <h2 className="mb-2 text-sm text-muted">{title}</h2>
              <ul className="flex flex-wrap gap-2">
                {ids.map((id) => (
                  <li key={id} className="rounded-full bg-raised px-3 py-1 text-sm">
                    <bdi>{(labels as Record<string, string>)[id]}</bdi>
                  </li>
                ))}
              </ul>
            </section>
          ),
        )}
        <p className="text-sm text-muted">
          {t.joined}: {new Date(p.created_at).toLocaleDateString(locale === "he" ? "he-IL" : "en-GB", { timeZone: "Asia/Jerusalem" })}
          {p.country && ` · ${new Intl.DisplayNames([locale], { type: "region" }).of(p.country)}`}
        </p>
      </div>
    </article>
  );
}
