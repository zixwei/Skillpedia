// Tokenizer shared by indexing and querying.
// - Lowercases, splits on anything that is not a letter or a digit
//   (Unicode-aware), so slugs like `grim:council:dashboard` and
//   `wicked-garden-qe` split into words.
// - CJK runs (Chinese, Japanese kana, Korean Hangul) have no spaces, so a
//   run becomes overlapping character bigrams: 公众号配图 -> 公众 众号 号配 配图.
//   A one-character run stays a single token.
// Keyword search only; semantic search is a later step.

const CJK_CHAR = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/u;

export const isCjk = (s) => CJK_CHAR.test(s);

/** @param {unknown} text @returns {string[]} */
export function tokenize(text) {
  const out = [];
  const runs = String(text ?? '').toLowerCase().split(/[^\p{L}\p{N}]+/u);
  for (const run of runs) {
    if (!run) continue;
    let seg = '';
    let segIsCjk = null;
    const flush = () => {
      if (!seg) return;
      if (segIsCjk) {
        const chars = Array.from(seg);
        if (chars.length === 1) out.push(seg);
        else for (let i = 0; i < chars.length - 1; i++) out.push(chars[i] + chars[i + 1]);
      } else {
        out.push(seg);
      }
      seg = '';
    };
    for (const ch of run) {
      const c = isCjk(ch);
      if (segIsCjk !== null && c !== segIsCjk) flush();
      segIsCjk = c;
      seg += ch;
    }
    flush();
  }
  return out;
}
