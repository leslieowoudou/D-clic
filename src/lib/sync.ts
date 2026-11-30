import type { SupabaseClient } from "@supabase/supabase-js";
import { emptyState, type LessonProgress, type ProgressState } from "./progress";
import type { Plan } from "./types";

/** Charge la progression distante (une ligne par leçon). Lève une erreur si la lecture échoue. */
export async function pullRemote(sb: SupabaseClient, uid: string): Promise<{ state: ProgressState; plan: Plan }> {
  const [lessons, activity, profile] = await Promise.all([
    sb.from("lesson_progress").select("lesson_id,data,updated_at").eq("user_id", uid),
    sb.from("activity").select("day").eq("user_id", uid),
    sb.from("profiles").select("display_name,plan,project,project_updated_at").eq("id", uid).maybeSingle(),
  ]);
  const err = lessons.error ?? activity.error ?? profile.error;
  if (err) throw new Error(`Lecture impossible : ${err.message}`);
  const state = emptyState();
  for (const row of lessons.data ?? []) state.lessons[row.lesson_id] = row.data as LessonProgress;
  state.days = (activity.data ?? []).map((r) => r.day as string).sort();
  state.project = (profile.data?.project as Record<string, string>) ?? {};
  state.projectUpdatedAt = profile.data?.project_updated_at ? Date.parse(profile.data.project_updated_at) : 0;
  state.displayName = profile.data?.display_name ?? "";
  return { state, plan: (profile.data?.plan as Plan) ?? "free" };
}

/**
 * Écrit ce qui a changé depuis `since`. Lève une erreur au moindre échec (l'appelant réessaie) :
 * on ne perd plus rien en silence.
 */
export async function pushRemote(sb: SupabaseClient, uid: string, state: ProgressState, since: number): Promise<void> {
  const rows = Object.entries(state.lessons)
    .filter(([, lp]) => lp.updatedAt >= since)
    .map(([lesson_id, data]) => ({ user_id: uid, lesson_id, data, updated_at: new Date(data.updatedAt || Date.now()).toISOString() }));
  if (rows.length) {
    const { error } = await sb.from("lesson_progress").upsert(rows);
    if (error) throw new Error(`Écriture de la progression : ${error.message}`);
  }
  if (state.days.length) {
    const { error } = await sb.from("activity").upsert(state.days.map((day) => ({ user_id: uid, day })), { ignoreDuplicates: true });
    if (error) throw new Error(`Écriture de l'activité : ${error.message}`);
  }
  // Le profil n'est réécrit que s'il a changé ici : sinon on écraserait ce qu'un autre appareil a enregistré.
  if (state.projectUpdatedAt >= since) {
    const { data, error } = await sb.from("profiles").update({
      project: state.project,
      project_updated_at: new Date(state.projectUpdatedAt || Date.now()).toISOString(),
      display_name: state.displayName,
    }).eq("id", uid).select("id");
    if (error) throw new Error(`Écriture du profil : ${error.message}`);
    if (!data?.length) throw new Error("Profil introuvable (voir la requête de rattrapage dans le README).");
  }
}
