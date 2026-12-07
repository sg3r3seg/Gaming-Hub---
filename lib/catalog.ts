// Keep in sync with the check constraints in supabase/migrations.
export const GAMES = {
  fortnite: "Fortnite",
  gta: "GTA V / FiveM",
  roblox: "Roblox",
  minecraft: "Minecraft",
  eafc: "EA Sports FC",
  cod: "Call of Duty",
  valorant: "Valorant",
  cs: "Counter-Strike",
  lol: "League of Legends",
} as const;

export const PLATFORMS = {
  pc: "PC",
  playstation: "PlayStation",
  xbox: "Xbox",
  switch: "Nintendo Switch",
  mobile: "Mobile",
} as const;

export const COUNTRIES = ["IL", "US", "GB", "FR", "DE", "CA"] as const;
