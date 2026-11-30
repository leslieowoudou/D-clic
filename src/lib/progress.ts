import type { Lesson, Track } from "./types";

export type LessonProgress = {
  /** Index de l'étape courante. */
  step: number;
  /** Ids des étapes validées. */
  doneSteps: string[];
  done: boolean;
  /** Réponses aux quiz : id d'étape -> index choisi. */
  quiz: Record<string, number>;
  /** Cases cochées : id d'étape -> indices. */
  ticks: Record<string, number[]>;
  updatedAt: number;
};

export type ProgressState = {
  lessons: Record<string, LessonProgress>;
  /** Données saisies, partagées entre leçons (idée, personnage, script…). */
  project: Record<string, string>;
  projectUpdatedAt: number;
  /** Jours d'activité (YYYY-MM-DD, heure locale). */
  days: string[];
  displayName: string;
};

export const emptyState = (): ProgressState => ({
  lessons: {},
  project: {},
  projectUpdatedAt: 0,
  days: [],
  displayName: "",
});

export const emptyLesson = (): LessonProgress => ({
  step: 0, doneSteps: [], done: false, quiz: {}, ticks: {}, updatedAt: 0,
});

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Fusion sans perte : la leçon la plus récente gagne, les jours d'activité sont réunis. */
export function mergeStates(a: ProgressState, b: ProgressState): ProgressState {
  const lessons: Record<string, LessonProgress> = { ...a.lessons };
  for (const [id, lp] of Object.entries(b.lessons)) {
    const cur = lessons[id];
    if (!cur || lp.updatedAt > cur.updatedAt) lessons[id] = lp;
  }
  const newerProject = b.projectUpdatedAt > a.projectUpdatedAt ? b : a;
  return {
    lessons,
    project: newerProject.project,
    projectUpdatedAt: newerProject.projectUpdatedAt,
    days: [...new Set([...a.days, ...b.days])].sort(),
    displayName: a.displayName || b.displayName,
  };
}

const required = (track: Track) => track.lessons.filter((l) => !l.optional);

export const lessonProgressPct = (lesson: Lesson, state: ProgressState) => {
  const lp = state.lessons[lesson.id];
  if (!lp) return 0;
  if (lp.done) return 100;
  return Math.round((lp.doneSteps.length / lesson.steps.length) * 100);
};

export const trackProgressPct = (track: Track, state: ProgressState) =>
  required(track).length
    ? Math.round(required(track).reduce((s, l) => s + lessonProgressPct(l, state), 0) / required(track).length)
    : 0;

export const isTrackDone = (track: Track, state: ProgressState) =>
  required(track).length > 0 && required(track).every((l) => state.lessons[l.id]?.done);

/** Leçon déverrouillée quand toutes les leçons obligatoires qui la précèdent sont terminées. */
export const isUnlocked = (track: Track, index: number, state: ProgressState) =>
  track.lessons.slice(0, index).every((l) => l.optional || state.lessons[l.id]?.done);

export const hasProgress = (s: ProgressState) =>
  Object.keys(s.lessons).length > 0 || Object.keys(s.project).length > 0 || s.days.length > 0;

/**
 * Que garder à la connexion ? `owner` = identifiant du compte à qui appartiennent les données locales
 * (absent : progression d'invité).
 * - mêmes données que ce compte : fusion sans perte ;
 * - progression d'invité : fusion, sauf si le compte a déjà une progression, auquel cas on demande ;
 * - données d'une autre personne : on les ignore, pour ne jamais les mélanger.
 */
export function resolveSignIn(
  local: ProgressState,
  remote: ProgressState,
  owner: string | null,
  uid: string,
  askMerge: () => boolean,
): ProgressState {
  if (owner === uid) return mergeStates(local, remote);
  if (owner) return remote;
  if (!hasProgress(local)) return remote;
  if (!hasProgress(remote) || askMerge()) return mergeStates(local, remote);
  return remote;
}
