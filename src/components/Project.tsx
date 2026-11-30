"use client";

import { useStore } from "@/lib/store";
import { Side } from "./Side";

const words = (t: string) => t.split(/\s+/).filter(Boolean).length;

export function Project() {
  const { ready, state } = useStore();
  if (!ready) return <div className="pg one"><p className="mu">Chargement…</p></div>;
  const p = state.project;
  const scenes = ((p.scenes ?? "").match(/sc[eè]ne\s*\d/gi) ?? []).length;
  return (
    <div className="pg">
      <Side active="projet" />
      <main>
        <h1 className="ttl">Mon projet<i>.</i></h1>
        <div className="grid">
          {[["Personnage", p.perso || "—"], ["Idée", p.idee || "—"], ["Script", `${words(p.script ?? "")} mots`], ["Scènes", String(scenes)]].map(([k, v]) => (
            <div className="card" key={k}><span className="mu">{k}</span><h2>{v}</h2></div>
          ))}
        </div>
        {p.script && <div className="card" style={{ marginTop: 20 }}><h2>Mon script</h2><pre>{p.script}</pre></div>}
        {p.scenes && <div className="card" style={{ marginTop: 20 }}><h2>Mes scènes et personnages</h2><pre>{p.scenes}</pre></div>}
      </main>
    </div>
  );
}
