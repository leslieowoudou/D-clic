"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { tracks } from "@content/tracks";
import { useStore } from "@/lib/store";
import { trackProgressPct } from "@/lib/progress";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { SyncBadge } from "./SyncBadge";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const path = usePathname();
  const { ready, state, userEmail, accountKind, signOut } = useStore();
  const [menu, setMenu] = useState(false);
  // Dans une leçon, l'en-tête est celui du lecteur (comme dans le prototype).
  if (/^\/parcours\/[^/]+\/[^/]+/.test(path)) return null;

  const avail = tracks.filter((t) => t.status === "available");
  const total = avail.length ? Math.round(avail.reduce((s, t) => s + trackProgressPct(t, state), 0) / avail.length) : 0;
  const initial = (state.displayName || userEmail || "?").charAt(0).toUpperCase();

  return (
    <header className="top">
      <div className="tl">
        <Link href="/" className="logo"><Logo /></Link>
        <span className="sep" />
        <Link href="/parcours" className={`pill${path.startsWith("/parcours") ? " on" : ""}`}><Icon n="cap" /><span>Cours</span></Link>
        <Link href="/projet" className={`pill${path === "/projet" ? " on" : ""}`}><Icon n="doc" /><span>Mon projet</span></Link>
      </div>
      <div className="tr">
        <SyncBadge />
        <ThemeToggle />
        {ready && <Link href="/parcours" className="pro" title="Progression">{total} %</Link>}
        <div className="av">
          {accountKind !== "none" ? (
            <>
              <button className="avb" aria-label="Mon profil" aria-expanded={menu} onClick={() => setMenu(!menu)}>{initial}</button>
              {menu && (
                <div className="mn" onClick={() => setMenu(false)}>
                  <div className="mi">
                    <b>{state.displayName || "Mon profil"}</b>
                    <span className="mu">{accountKind === "cloud" ? userEmail : "Profil sur cet appareil"}</span>
                  </div>
                  <Link href="/profil">Profil et badges</Link>
                  {accountKind === "cloud" && <button onClick={() => signOut()}>Se déconnecter</button>}
                </div>
              )}
            </>
          ) : (
            <Link href="/connexion" className="avb" aria-label="Créer mon profil ou me connecter"><Icon n="user" /></Link>
          )}
        </div>
      </div>
    </header>
  );
}
