"use client";

import Link from "next/link";
import type { Track } from "@/lib/types";
import { useStore } from "@/lib/store";
import { isTrackDone } from "@/lib/progress";
import { brand } from "@/config";
import { Logo } from "./Logo";

export function Certificate({ track }: { track: Track }) {
  const { ready, state, setDisplayName } = useStore();
  if (!ready) return <div className="pg one"><p className="mu">Chargement…</p></div>;
  if (!isTrackDone(track, state))
    return (
      <div className="pg one"><div className="card">
        <h1 className="ph" style={{ fontSize: 24 }}>Certificat non disponible</h1>
        <p className="mu">Termine toutes les leçons du parcours pour l&apos;obtenir.</p>
        <div><Link href={`/parcours/${track.slug}`} className="btn pr">Retour au parcours</Link></div>
      </div></div>
    );
  const last = Math.max(...track.lessons.map((l) => state.lessons[l.id]?.updatedAt ?? 0));
  return (
    <div className="pg one">
      <main>
        <div className="card noprint" style={{ maxWidth: 420 }}>
          <label>Nom sur le certificat
            <input type="text" value={state.displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Ton prénom et nom" />
          </label>
          <div><button className="btn pr" onClick={() => window.print()}>Imprimer / enregistrer en PDF</button></div>
        </div>
        <article className="cert">
          <div style={{ display: "flex", justifyContent: "center", gap: 10, alignItems: "center", fontWeight: 700 }}><Logo /> · Certificat de réussite</div>
          <p className="mu" style={{ marginTop: 28 }}>Décerné à</p>
          <p className="nm">{state.displayName || "………………"}</p>
          <p className="mu">pour avoir terminé le parcours</p>
          <h2 style={{ fontSize: 24, marginTop: 6 }}>{track.title}</h2>
          <p className="mu" style={{ marginTop: 24 }}>{brand.name} · {track.lessons.length} leçons validées · {new Date(last).toLocaleDateString("fr-FR", { dateStyle: "long" })}</p>
        </article>
      </main>
    </div>
  );
}
