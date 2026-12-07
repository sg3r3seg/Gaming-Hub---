export function Avatar({ url, name, size = 56 }: { url: string | null; name: string; size?: number }) {
  const style = { width: size, height: size };
  return url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt={name} style={style} className="shrink-0 rounded-full border-2 border-neon object-cover" />
  ) : (
    <span style={style} aria-hidden className="grid shrink-0 place-items-center rounded-full border-2 border-neon bg-raised font-bold uppercase">
      {name.slice(0, 1)}
    </span>
  );
}
