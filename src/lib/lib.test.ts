import { describe, expect, it } from "vitest";
import { renderTemplate } from "./template";
import { runRules } from "./checks";
import { computeStreak, computeXp, earnedBadges } from "./gamification";
import { dayKey, emptyLesson, emptyState, isTrackDone, isUnlocked, mergeStates } from "./progress";
import { tracks } from "@content/tracks";
import { videoIa } from "@content/tracks/video-ia/track";

describe("template", () => {
  it("remplace, utilise les défauts, ignore les espaces", () => {
    expect(renderTemplate("{{a}} / {{b|def}} / {{c}}", { a: " x ", b: "" })).toBe("x / def / …");
  });
});

describe("checks", () => {
  it("valide un script avec accroche courte et personnage", () => {
    const text = "[Narration] : Un matin.\nNOÉ : Bonjour tout le monde je suis là pour vous.\nLUCIE : Salut Noé ça va bien aujourd'hui.\nNOÉ : Oui très bien merci beaucoup à toi.";
    const r = runRules(
      [
        { type: "firstLineMaxWords", max: 14, label: "a", tip: "" },
        { type: "mentionsField", field: "perso", label: "b", tip: "" },
        { type: "minLines", min: 4, label: "c", tip: "" },
        { type: "minWords", min: 40, label: "d", tip: "" },
      ],
      text,
      { perso: "noé" },
    );
    expect(r.map((x) => x.ok)).toEqual([true, true, true, false]);
  });
  it("les exemples du contenu passent leurs propres règles", () => {
    for (const l of videoIa.lessons) for (const s of l.steps) {
      if (s.type !== "paste") continue;
      const r = runRules(s.rules, s.example, { perso: "Noé" });
      expect(r.filter((x) => x.ok).length, `${l.id}/${s.id}`).toBeGreaterThanOrEqual(s.minPassed);
    }
  });
});

describe("gamification", () => {
  it("xp dérivé sans double comptage", () => {
    const s = emptyState();
    s.lessons.a = { ...emptyLesson(), doneSteps: ["1", "2"], done: true };
    expect(computeXp(s)).toBe(20 + 50);
  });
  it("série : aujourd'hui ou hier compte, un trou la coupe", () => {
    const today = new Date(2026, 5, 10);
    expect(computeStreak(["2026-06-10", "2026-06-09", "2026-06-08"], today)).toBe(3);
    expect(computeStreak(["2026-06-09", "2026-06-08"], today)).toBe(2);
    expect(computeStreak(["2026-06-07"], today)).toBe(0);
    expect(dayKey(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
  it("badge de parcours quand tout est terminé", () => {
    const s = emptyState();
    for (const l of videoIa.lessons) s.lessons[l.id] = { ...emptyLesson(), done: true, doneSteps: l.steps.map((x) => x.id) };
    expect(earnedBadges(s, tracks)).toContain("track-video-ia");
  });
});

describe("progress", () => {
  it("déverrouillage séquentiel", () => {
    const s = emptyState();
    expect(isUnlocked(videoIa, 0, s)).toBe(true);
    expect(isUnlocked(videoIa, 1, s)).toBe(false);
    s.lessons[videoIa.lessons[0].id] = { ...emptyLesson(), done: true };
    expect(isUnlocked(videoIa, 1, s)).toBe(true);
  });
  it("une leçon facultative ne bloque pas la suivante ni le certificat", () => {
    const i = videoIa.lessons.findIndex((l) => l.optional);
    expect(i).toBeGreaterThan(0);
    const s = emptyState();
    for (const l of videoIa.lessons.slice(0, i)) s.lessons[l.id] = { ...emptyLesson(), done: true };
    expect(isUnlocked(videoIa, i + 1, s)).toBe(true);
    for (const l of videoIa.lessons) if (!l.optional) s.lessons[l.id] = { ...emptyLesson(), done: true };
    expect(isTrackDone(videoIa, s)).toBe(true);
  });
  it("fusion : la leçon la plus récente gagne, les jours s'additionnent", () => {
    const a = emptyState(), b = emptyState();
    a.lessons.x = { ...emptyLesson(), step: 1, updatedAt: 10 };
    b.lessons.x = { ...emptyLesson(), step: 3, updatedAt: 20 };
    a.days = ["2026-01-01"]; b.days = ["2026-01-02"];
    const m = mergeStates(a, b);
    expect(m.lessons.x.step).toBe(3);
    expect(m.days).toEqual(["2026-01-01", "2026-01-02"]);
  });
  it("ids de leçons et d'étapes uniques", () => {
    const ids = videoIa.lessons.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of videoIa.lessons) expect(new Set(l.steps.map((s) => s.id)).size).toBe(l.steps.length);
  });
});

import { hasProgress, resolveSignIn } from "./progress";

describe("connexion : que garder ?", () => {
  const withLesson = (id: string, step: number) => {
    const s = emptyState();
    s.lessons[id] = { ...emptyLesson(), step, updatedAt: step };
    return s;
  };
  const empty = emptyState();
  const never = () => { throw new Error("ne devrait pas demander"); };

  it("détecte une progression", () => {
    expect(hasProgress(empty)).toBe(false);
    expect(hasProgress(withLesson("a", 1))).toBe(true);
  });
  it("même propriétaire : fusion sans perte", () => {
    const r = resolveSignIn(withLesson("a", 1), withLesson("b", 2), "u1", "u1", never);
    expect(Object.keys(r.lessons).sort()).toEqual(["a", "b"]);
  });
  it("données d'une autre personne : jamais mélangées", () => {
    const r = resolveSignIn(withLesson("a", 1), withLesson("b", 2), "autre", "u1", never);
    expect(Object.keys(r.lessons)).toEqual(["b"]);
  });
  it("invité + compte vide : on garde la progression d'invité sans rien demander", () => {
    const r = resolveSignIn(withLesson("a", 1), empty, null, "u1", never);
    expect(Object.keys(r.lessons)).toEqual(["a"]);
  });
  it("invité + compte déjà rempli : on demande, et on respecte la réponse", () => {
    const yes = resolveSignIn(withLesson("a", 1), withLesson("b", 2), null, "u1", () => true);
    expect(Object.keys(yes.lessons).sort()).toEqual(["a", "b"]);
    const no = resolveSignIn(withLesson("a", 1), withLesson("b", 2), null, "u1", () => false);
    expect(Object.keys(no.lessons)).toEqual(["b"]);
  });
  it("rien en local : on prend le compte", () => {
    expect(Object.keys(resolveSignIn(empty, withLesson("b", 2), null, "u1", never).lessons)).toEqual(["b"]);
  });
});
