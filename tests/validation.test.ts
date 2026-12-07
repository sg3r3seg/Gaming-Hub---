import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { GAMES, PLATFORMS } from "../lib/catalog.ts";
import { dictionaries } from "../lib/i18n.ts";
import { isStrongPassword, isUsername, parseProfile, safeNext } from "../lib/validation.ts";

const uid = "11111111-1111-1111-1111-111111111111";
const form = (entries: [string, string][]) => {
  const f = new FormData();
  entries.forEach(([k, v]) => f.append(k, v));
  return f;
};

test("username rules", () => {
  assert.ok(isUsername("shay_99"));
  for (const bad of ["ab", "Admin", "admin", "has space", "שחקן", "a".repeat(21)]) assert.ok(!isUsername(bad), bad);
});

test("password rules", () => {
  assert.ok(isStrongPassword("gamer1234"));
  for (const bad of ["short1", "onlyletters", "12345678"]) assert.ok(!isStrongPassword(bad), bad);
});

test("redirects stay on this site", () => {
  assert.equal(safeNext("/onboarding"), "/onboarding");
  for (const bad of ["https://evil.example", "//evil.example", "/\\evil.example", "/\t/evil.example", null]) {
    assert.equal(safeNext(bad), "/");
  }
});

test("profile parsing", () => {
  const ok = parseProfile(form([["username", " Shay_99 "], ["favorite_games", "cs"], ["favorite_games", "cs"]]), uid);
  assert.ok("data" in ok);
  assert.equal(ok.data.username, "shay_99");
  assert.deepEqual(ok.data.favorite_games, ["cs"]);
  assert.equal(ok.data.country, null);
});

test("profile parsing rejects tampering", () => {
  const cases: [string, string][] = [
    ["favorite_games", "toString"],
    ["platforms", "amiga"],
    ["country", "XX"],
    ["avatar_path", "22222222-2222-2222-2222-222222222222/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.png"],
    ["avatar_path", `${uid}/../x.png`],
    ["bio", "x".repeat(201)],
  ];
  for (const entry of cases) {
    assert.ok("error" in parseProfile(form([["username", "valid_name"], entry]), uid), entry.join("="));
  }
});

test("app lists match database constraints", () => {
  const sql = readFileSync(new URL("../supabase/migrations/0001_phase1.sql", import.meta.url), "utf8");
  for (const list of [GAMES, PLATFORMS]) {
    assert.ok(sql.includes(`array[${Object.keys(list).map((k) => `'${k}'`).join(",")}]`));
  }
});

test("every translation is filled", () => {
  for (const dict of Object.values(dictionaries)) {
    for (const [key, value] of Object.entries(dict)) assert.ok(value.trim(), key);
  }
});
