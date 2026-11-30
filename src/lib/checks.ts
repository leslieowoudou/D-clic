import type { Rule } from "./types";

export type CheckResult = { ok: boolean; label: string; tip: string };

const lines = (t: string) => t.split(/\n+/).filter((l) => l.trim());
/** Retire un préfixe « NOM : » ou « [Narration] : » d'une ligne de script. */
const stripSpeaker = (l: string) => l.replace(/^\s*(\[[^\]]*\]|[A-Za-zÀ-ÿ’' -]{1,24})\s*:\s*/, "").trim();
const wordCount = (t: string) =>
  lines(t).reduce((n, l) => {
    const s = stripSpeaker(l);
    return n + (s ? s.split(/\s+/).length : 0);
  }, 0);

export function runRules(rules: Rule[], text: string, project: Record<string, string>): CheckResult[] {
  return rules.map((r) => {
    let ok = false;
    switch (r.type) {
      case "minWords": {
        const w = wordCount(text);
        ok = w >= r.min && (r.max === undefined || w <= r.max);
        break;
      }
      case "minChars":
        ok = text.trim().length >= r.min;
        break;
      case "minLines":
        ok = lines(text).length >= r.min;
        break;
      case "matchCount":
        ok = (text.match(new RegExp(r.pattern, "gi")) ?? []).length >= r.min;
        break;
      case "firstLineMaxWords": {
        const first = lines(text)[0];
        const n = first ? stripSpeaker(first).split(/\s+/).filter(Boolean).length : 0;
        ok = n > 0 && n <= r.max;
        break;
      }
      case "mentionsField": {
        const v = (project[r.field] ?? "").trim().toLowerCase();
        ok = !v || text.toLowerCase().includes(v);
        break;
      }
    }
    return { ok, label: r.label, tip: r.tip };
  });
}
