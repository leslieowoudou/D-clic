"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { Track } from "@/lib/types";
import { useStore } from "@/lib/store";
import { isTrackDone, isUnlocked, lessonProgressPct } from "@/lib/progress";
import { canAccess } from "@/lib/access";
import { Icon } from "./Icon";
import { ProgressBar } from "./ProgressBar";
import { Side } from "./Side";

function Banner({ track }: { track: Track }) {
  const fini = useSearchParams().get("fini");
  const lesson = track.lessons.find((l) => l.slug === fini);
  if (!lesson) return null;
  return <div className="card" style={{ borderColor: "var(--ok)", marginBottom: 20 }} role="status"><b>🎉 Bravo, leçon « {lesson.title} » terminée ! +50 XP</b></div>;
}

export function TrackView({ track }: { track: Track }) {
  const { ready, state, plan } = useStore();
  if (!ready) return <div className="pg one"><p className="mu">Chargement…</p></div>;
  const done = isTrackDone(track, state);
  const kicker = (l: Track["lessons"][number]) => {
    const tag = l.tag ?? "Leçon";
    const same = track.lessons.filter((x) => (x.tag ?? "Leçon") === tag && !x.optional);
    return same.length > 1 ? `${tag} ${same.indexOf(l) + 1}` : tag;
  };
  const sections: { name: string; items: { l: Track["lessons"][number]; i: number }[] }[] = [];
  track.lessons.forEach((l, i) => {
    const name = l.section ?? "Leçons";
    let g = sections.find((x) => x.name === name);
    if (!g) sections.push((g = { name, items: [] }));
    g.items.push({ l, i });
  });
  return (
    <div className="pg">
      <Side active="cours" />
      <main>
        <nav className="bc" aria-label="Fil d'Ariane"><Link href="/parcours">Cours</Link><span>/</span><b>{track.title}</b></nav>
        <h1 className="ttl">{track.title}<i>.</i></h1>
        <Suspense><Banner track={track} /></Suspense>
        {done && (
          <div className="card" style={{ borderColor: "var(--ac)", marginBottom: 20 }}>
            <h2>🏆 Parcours terminé !</h2>
            <div><Link href={`/certificat/${track.slug}`} className="btn pr">Voir mon certificat</Link></div>
          </div>
        )}
        <p className="lead">{track.summary}</p>
        {sections.map(({ name, items }) => (
          <section key={name} style={{ marginBottom: 32 }}>
            <div className="sec"><h2>{name}</h2><span className="cnt">{items.length} leçon{items.length > 1 ? "s" : ""}</span></div>
            <div className="grid" style={{ marginTop: 16 }}>
              {items.map(({ l, i }) => {
                const ok = isUnlocked(track, i, state) && canAccess(l, plan);
                const pct = lessonProgressPct(l, state);
                const cover = l.cover ?? track.cover;
                const inner = (
                  <>
                    <div className="th" style={{ backgroundImage: cover ? `linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.7)),url(${cover})` : undefined }}>
                      <span className="k">{l.optional ? "Facultatif" : kicker(l)}</span><span>{l.title}</span>{!ok && <Icon n="lock" />}
                    </div>
                    <div className="cb2">
                      <h3>{l.title}{l.access === "premium" ? " · Premium" : ""}</h3><p>{l.summary}</p>
                      <ProgressBar value={pct} label={l.title} />
                      <span className="pc">{pct === 100 ? "Terminée" : `${l.minutes} min · ${l.steps.length} étapes`}</span>
                    </div>
                  </>
                );
                return ok
                  ? <Link key={l.id} href={`/parcours/${track.slug}/${l.slug}`} className="cd">{inner}</Link>
                  : <div key={l.id} className="cd lock" aria-disabled="true">{inner}</div>;
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
