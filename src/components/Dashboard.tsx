"use client";

import Link from "next/link";
import type { Track } from "@/lib/types";
import { useStore } from "@/lib/store";
import { lessonProgressPct, trackProgressPct } from "@/lib/progress";
import { BADGES, computeStreak, computeXp, earnedBadges, levelOf } from "@/lib/gamification";
import { ProgressBar } from "./ProgressBar";
import { Side } from "./Side";
import { supabaseEnabled } from "@/lib/supabase/client";

export function Dashboard({ tracks }: { tracks: Track[] }) {
  const { ready, state, accountKind } = useStore();
  if (!ready) return <div className="pg one"><p className="mu">Chargement…</p></div>;
  const xp = computeXp(state);
  const lv = levelOf(xp);
  const earned = earnedBadges(state, tracks);
  return (
    <div className="pg">
      <Side active="cours" />
      <main>
        <h1 className="ttl">{state.displayName ? `Salut ${state.displayName}` : "Cours"}<i>.</i></h1>
        {accountKind === "none" && (
          <div className="card cta" style={{ marginBottom: 20 }}>
            <h2>{supabaseEnabled ? "💾 Sauvegarde ta progression en ligne" : "👤 Crée ton profil"}</h2>
            <p className="mu">
              {supabaseEnabled
                ? "Crée ton compte avec ton e-mail : tu recevras un code à 6 chiffres, sans mot de passe. Tu retrouveras ta progression sur tous tes appareils."
                : "Donne ton prénom pour personnaliser ton parcours et ton certificat. Ta progression reste sur cet appareil."}
            </p>
            <div><Link href="/connexion" className="btn pr">{supabaseEnabled ? "Créer mon compte" : "Créer mon profil"}</Link></div>
          </div>
        )}
        <section className="stats" aria-label="Statistiques">
          <div className="card"><span className="mu">Niveau {lv.level}</span><span className="big">⭐ {xp} XP</span><ProgressBar value={lv.into} label="Vers le niveau suivant" /></div>
          <div className="card"><span className="mu">Série en cours</span><span className="big">🔥 {computeStreak(state.days)} jour(s)</span></div>
          <div className="card"><span className="mu">Badges</span><span className="big">🏅 {earned.length} / {BADGES.length}</span></div>
        </section>
        <div className="sec"><h2>Parcours</h2><span className="cnt">{tracks.length} parcours</span></div>
        <p className="lead">Choisis un parcours pour voir ses leçons.</p>
        <div className="grid">
          {tracks.map((t) => {
            const avail = t.status === "available";
            const done = t.lessons.filter((l) => lessonProgressPct(l, state) === 100).length;
            const inner = (
              <>
                <div className="th" style={{ backgroundImage: t.cover ? `linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.7)),url(${t.cover})` : undefined }}>
                  <span className="k">{avail ? "Parcours" : `Bientôt · ${t.release}`}</span><span>{t.emoji} {t.title}</span>
                </div>
                <div className="cb2">
                  <h3>{t.title}</h3><p>{t.summary}</p>
                  {avail ? <><ProgressBar value={trackProgressPct(t, state)} label={`Progression ${t.title}`} /><span className="pc">{done} / {t.lessons.length} leçons terminées</span></> : <span className="pc">En préparation</span>}
                </div>
              </>
            );
            return avail
              ? <Link key={t.id} href={`/parcours/${t.slug}`} className="cd">{inner}</Link>
              : <div key={t.id} className="cd lock" aria-disabled="true">{inner}</div>;
          })}
        </div>
        <p className="mu" style={{ marginTop: 32 }}>Les offres des outils cités (gratuit, étudiant, abonnement) changent souvent : vérifie toujours les conditions actuelles.</p>
      </main>
    </div>
  );
}
