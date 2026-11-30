"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { dayKey, emptyLesson, emptyState, resolveSignIn, type LessonProgress, type ProgressState } from "./progress";
import { getSupabase } from "./supabase/client";
import { pullRemote, pushRemote } from "./sync";
import type { Plan } from "./types";

const KEY = "declic:v1";
/** Identifiant du compte en ligne à qui appartiennent les données locales (absent : progression d'invité). */
const OWNER_KEY = "declic:owner";

export type SyncStatus = "idle" | "saving" | "error";

type Ctx = {
  ready: boolean;
  state: ProgressState;
  plan: Plan;
  /** E-mail du compte en ligne (uniquement quand il est connecté). */
  userEmail: string | null;
  /**
   * "cloud" : compte en ligne, progression sauvegardée sur le serveur ;
   * "device" : simple profil (prénom) sur cet appareil, aucune authentification ;
   * "none" : invité.
   */
  accountKind: "none" | "device" | "cloud";
  syncStatus: SyncStatus;
  updateLesson: (id: string, fn: (lp: LessonProgress) => LessonProgress) => void;
  setProject: (key: string, value: string) => void;
  setDisplayName: (name: string) => void;
  signOut: () => Promise<void>;
  reset: () => void;
};

const StoreCtx = createContext<Ctx | null>(null);

export const useStore = () => {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore hors StoreProvider");
  return c;
};

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...emptyState(), ...JSON.parse(raw) } : emptyState();
  } catch {
    return emptyState();
  }
}

const saveLocal = (s: ProgressState) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* stockage plein ou bloqué : on continue en mémoire */
  }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(emptyState);
  const [ready, setReady] = useState(false);
  const [plan, setPlan] = useState<Plan>("free");
  const [cloudEmail, setCloudEmail] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");

  const uid = useRef<string | null>(null);
  const attachingFor = useRef<string | null>(null);
  const stateRef = useRef<ProgressState>(state);
  const lastSynced = useRef(0); // horodatage du début de la dernière sauvegarde réussie
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const retryDelay = useRef(5000);

  /** Envoie au serveur ce qui a changé. En cas d'échec : on le signale et on réessaie, sans rien perdre. */
  const flush = useCallback(async () => {
    const sb = getSupabase();
    if (!sb || !uid.current) return;
    const startedAt = Date.now();
    setSyncStatus("saving");
    try {
      await pushRemote(sb, uid.current, stateRef.current, lastSynced.current);
      lastSynced.current = startedAt;
      retryDelay.current = 5000;
      setSyncStatus("idle");
    } catch {
      setSyncStatus("error");
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, retryDelay.current);
      retryDelay.current = Math.min(retryDelay.current * 2, 60000);
    }
  }, []);

  const scheduleFlush = useCallback((delay = 1200) => {
    if (!uid.current) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, delay);
  }, [flush]);

  /** Rattache la session en ligne : charge le compte, fusionne selon des règles sûres, puis sauvegarde. */
  const attach = useCallback(async (userId: string, email: string | null, base: ProgressState) => {
    const sb = getSupabase();
    if (!sb || attachingFor.current === userId) return;
    attachingFor.current = userId;
    uid.current = userId;
    setCloudEmail(email);
    try {
      const remote = await pullRemote(sb, userId);
      setPlan(remote.plan);
      const merged = resolveSignIn(
        base,
        remote.state,
        localStorage.getItem(OWNER_KEY),
        userId,
        () => window.confirm("Cet appareil contient une progression d'invité. La fusionner avec ton compte ?"),
      );
      localStorage.setItem(OWNER_KEY, userId);
      stateRef.current = merged;
      setState(merged);
      saveLocal(merged);
      lastSynced.current = 0; // première synchro : on envoie tout ce qui n'existe pas encore en ligne
      await flush();
    } catch {
      setSyncStatus("error");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        attachingFor.current = null;
        void attach(userId, email, base);
      }, 8000);
    }
  }, [flush]);

  // Chargement initial + écoute de la session.
  useEffect(() => {
    const local = load();
    stateRef.current = local;
    setState(local);
    const sb = getSupabase();
    if (!sb) {
      setReady(true);
      return;
    }
    sb.auth.getSession().then(async ({ data }) => {
      const u = data.session?.user;
      if (u) await attach(u.id, u.email ?? null, local);
      setReady(true);
    });
    const { data: sub } = sb.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session?.user) void attach(session.user.id, session.user.email ?? null, load());
      if (event === "SIGNED_OUT") {
        clearTimeout(timer.current);
        uid.current = null;
        attachingFor.current = null;
        setCloudEmail(null);
        setPlan("free");
        setSyncStatus("idle");
        localStorage.removeItem(KEY); // les données du compte ne restent pas sur l'appareil
        localStorage.removeItem(OWNER_KEY);
        stateRef.current = emptyState();
        setState(emptyState());
      }
    });
    // Dernière chance d'envoyer les modifications quand l'onglet est quitté ou qu'on retrouve du réseau.
    const onLeave = () => { if (document.visibilityState === "hidden") void flush(); };
    const onOnline = () => void flush();
    document.addEventListener("visibilitychange", onLeave);
    window.addEventListener("online", onOnline);
    return () => {
      sub.subscription.unsubscribe();
      document.removeEventListener("visibilitychange", onLeave);
      window.removeEventListener("online", onOnline);
    };
  }, [attach, flush]);

  const mutate = useCallback((fn: (s: ProgressState) => ProgressState) => {
    const next = fn(stateRef.current);
    stateRef.current = next;
    setState(next);
    saveLocal(next);
    scheduleFlush();
  }, [scheduleFlush]);

  const withToday = (s: ProgressState): ProgressState => {
    const today = dayKey();
    return s.days.includes(today) ? s : { ...s, days: [...s.days, today].sort() };
  };

  const value = useMemo<Ctx>(() => ({
    ready, state, plan, syncStatus,
    userEmail: cloudEmail,
    accountKind: cloudEmail ? "cloud" : state.displayName ? "device" : "none",
    updateLesson: (id, fn) =>
      mutate((s) => withToday({
        ...s,
        lessons: { ...s.lessons, [id]: { ...fn(s.lessons[id] ?? emptyLesson()), updatedAt: Date.now() } },
      })),
    setProject: (key, v) =>
      mutate((s) => ({ ...s, project: { ...s.project, [key]: v }, projectUpdatedAt: Date.now() })),
    setDisplayName: (name) => mutate((s) => ({ ...s, displayName: name, projectUpdatedAt: Date.now() })),
    signOut: async () => {
      await getSupabase()?.auth.signOut();
    },
    reset: () => {
      clearTimeout(timer.current);
      localStorage.removeItem(KEY);
      localStorage.removeItem(OWNER_KEY);
      stateRef.current = emptyState();
      setState(emptyState());
    },
  }), [ready, state, plan, syncStatus, cloudEmail, mutate]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
