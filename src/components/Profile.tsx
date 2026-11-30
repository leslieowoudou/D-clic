"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { tracks } from "@content/tracks";
import { useStore } from "@/lib/store";
import { BADGES, computeXp, earnedBadges, levelOf } from "@/lib/gamification";
import { getSupabase, supabaseEnabled } from "@/lib/supabase/client";

export function Profile() {
  const { ready, state, plan, userEmail, accountKind, syncStatus, setDisplayName, signOut, reset } = useStore();
  const router = useRouter();
  const [err, setErr] = useState("");
  if (!ready) return <div className="pg one"><p className="mu">Chargement…</p></div>;
  const earned = earnedBadges(state, tracks);
  const xp = computeXp(state);

  const del = async () => {
    if (!confirm("Supprimer définitivement ton compte et ta progression ?")) return;
    const session = (await getSupabase()?.auth.getSession())?.data.session;
    const r = await fetch("/api/account/delete", { method: "POST", headers: { Authorization: `Bearer ${session?.access_token}` } });
    if (!r.ok) return setErr("La suppression a échoué. Réessaie plus tard.");
    await signOut();
    router.push("/");
  };

  return (
    <div className="pg one">
      <main>
        <h1 className="ttl">Mon profil<i>.</i></h1>
        <div className="card">
          <label>Prénom (affiché sur ton certificat)
            <input type="text" value={state.displayName} onChange={(e) => setDisplayName(e.target.value)} />
          </label>
          {accountKind === "cloud" && <p className="mu">Connecté : {userEmail}. Ta progression est sauvegardée en ligne{syncStatus === "error" ? " (sauvegarde en attente, nouvelle tentative automatique)" : ""}.</p>}
          {accountKind === "device" && <p className="mu"><b>Profil sur cet appareil.</b> Ta progression est enregistrée dans ce navigateur uniquement : elle n&apos;est pas protégée par un mot de passe et ne te suivra pas sur un autre appareil.</p>}
          {accountKind === "none" && <p className="mu">Mode invité : ta progression est enregistrée dans ce navigateur. <Link href="/connexion" style={{ textDecoration: "underline" }}>{supabaseEnabled ? "Créer un compte" : "Créer mon profil"}</Link>.</p>}
          <p>Offre : <b>{plan === "premium" ? "Premium" : "Gratuite"}</b> · Niveau {levelOf(xp).level} · {xp} XP</p>
        </div>
        <div className="sec" style={{ marginTop: 28 }}><h2>Badges</h2><span className="cnt">{earned.length} / {BADGES.length}</span></div>
        <div className="grid" style={{ marginTop: 16 }}>
          {BADGES.map((b) => (
            <div key={b.id} className={`card badge${earned.includes(b.id) ? "" : " off"}`}>
              <span className="big">{b.emoji}</span><h2>{b.title}</h2><p className="mu">{b.description}</p>
            </div>
          ))}
        </div>
        <div className="row" style={{ marginTop: 28 }}>
          {accountKind === "cloud" && <button className="btn" onClick={async () => { await signOut(); router.push("/"); }}>Se déconnecter</button>}
          {accountKind === "cloud"
            ? <button className="btn dg" onClick={del}>Supprimer mon compte</button>
            : <button className="btn dg" onClick={() => confirm("Effacer ton prénom et toute ta progression sur cet appareil ?") && reset()}>Effacer mes données</button>}
        </div>
        {err && <p role="alert" className="err">{err}</p>}
      </main>
    </div>
  );
}
