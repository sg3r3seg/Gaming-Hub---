import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { getLocale } from "@/lib/locale";
import { mediaUrl, requireUser } from "@/lib/session";

export default async function HomePage() {
  const { supabase, user, profile } = await requireUser();
  const { t } = await getLocale();
  const { data: gamers, error } = await supabase
    .from("profiles")
    .select("id, username, display_name, avatar_path")
    .not("username", "is", null)
    .neq("id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw new Error("Could not load gamers");

  return (
    <>
      <h1 className="text-2xl font-bold">{t.welcome}, <bdi>{profile.display_name || profile.username}</bdi></h1>
      <section className="card space-y-3">
        <h2 className="font-bold">{t.newGamers}</h2>
        {gamers.length === 0 && <p className="text-muted">{t.noGamers}</p>}
        <ul className="space-y-2">
          {gamers.map((g) => (
            <li key={g.id}>
              <Link href={`/u/${g.username}`} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-raised">
                <Avatar url={mediaUrl("avatars", g.avatar_path)} name={g.username!} size={44} />
                <span>
                  <bdi className="block font-medium">{g.display_name || g.username}</bdi>
                  <span dir="ltr" className="text-sm text-muted">@{g.username}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
