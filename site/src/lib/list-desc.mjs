// List-page cards (category/authors/skills) show a short description
// only; the full text lives on the skill page and in api/index.json.
// Caps dist size as the library grows (PR #98 slimming, item E).
export function listDesc(description, max = 200) {
  if (!description) return description;
  const text = String(description).trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text;
}
