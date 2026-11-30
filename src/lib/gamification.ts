import type { Badge, Track } from "./types";
import { dayKey, isTrackDone, type ProgressState } from "./progress";

export const XP_PER_STEP = 10;
export const XP_PER_LESSON = 50;
export const XP_PER_LEVEL = 100;

/** XP dérivé de la progression : jamais de double comptage possible. */
export function computeXp(state: ProgressState): number {
  return Object.values(state.lessons).reduce(
    (xp, lp) => xp + lp.doneSteps.length * XP_PER_STEP + (lp.done ? XP_PER_LESSON : 0),
    0,
  );
}

export const levelOf = (xp: number) => ({
  level: Math.floor(xp / XP_PER_LEVEL) + 1,
  into: xp % XP_PER_LEVEL,
  next: XP_PER_LEVEL,
});

/** Série en cours : jours consécutifs jusqu'à aujourd'hui (ou hier, si pas encore actif aujourd'hui). */
export function computeStreak(days: string[], today = new Date()): number {
  const set = new Set(days);
  const cursor = new Date(today);
  if (!set.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (set.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export const BADGES: Badge[] = [
  { id: "first-step", title: "Premier pas", description: "Valider une première étape.", emoji: "👣" },
  { id: "first-lesson", title: "Leçon réussie", description: "Terminer une leçon.", emoji: "✅" },
  { id: "streak-3", title: "Sur la lancée", description: "3 jours d'activité d'affilée.", emoji: "🔥" },
  { id: "streak-7", title: "Régulier", description: "7 jours d'activité d'affilée.", emoji: "🏅" },
  { id: "level-3", title: "Niveau 3", description: "Atteindre 200 XP.", emoji: "⭐" },
  { id: "track-video-ia", title: "Réalisateur·rice IA", description: "Terminer le parcours « Créer une vidéo avec l'IA ».", emoji: "🎬" },
];

export function earnedBadges(state: ProgressState, tracks: Track[], today = new Date()): string[] {
  const xp = computeXp(state);
  const streak = computeStreak(state.days, today);
  const lessons = Object.values(state.lessons);
  const earned: string[] = [];
  if (lessons.some((l) => l.doneSteps.length > 0)) earned.push("first-step");
  if (lessons.some((l) => l.done)) earned.push("first-lesson");
  if (streak >= 3) earned.push("streak-3");
  if (streak >= 7) earned.push("streak-7");
  if (xp >= 200) earned.push("level-3");
  const video = tracks.find((t) => t.id === "video-ia");
  if (video && isTrackDone(video, state)) earned.push("track-video-ia");
  return earned;
}
