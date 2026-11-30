import type { CSSProperties, ReactNode } from "react";
import type { Shot } from "@/lib/types";

const cx = (hl: string | undefined, key: string) => (hl === key ? " hl" : "");

function Frame({ url, children }: { url?: string; children: ReactNode }) {
  return (
    <div className="win">
      <div className="wbar"><span className="dot" /><span className="dot" /><span className="dot" />{url && <span className="url">{url}</span>}</div>
      <div className="sbody">{children}</div>
    </div>
  );
}

const Logo = ({ name }: { name: string }) => <b className="sl"><span className="sd" />{name}</b>;

/** Maquette d'écran stylisée (pas une capture) : montre où cliquer à chaque étape. */
export function StepShot({ s }: { s: Shot }) {
  if (s.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <figure className="shot"><img src={s.image} alt={s.alt ?? `Capture : ${s.name}`} loading="lazy" /></figure>;
  }
  const hl = s.hl;
  const style = { "--tint": s.tint ?? "var(--ac)" } as CSSProperties;
  let body: ReactNode;
  switch (s.kind) {
    case "landing":
      body = (
        <>
          <div className="sh-top"><Logo name={s.name} /><span className="sp1" /><span className={`sbtn ghost${cx(hl, "login")}`}>Se connecter</span><span className={`sbtn${cx(hl, "signup")}`}>S&apos;inscrire</span></div>
          <div className="sh-hero"><b>Bienvenue sur {s.name}</b><i /><i style={{ width: "55%" }} /><span className="sbtn">Commencer</span></div>
        </>
      );
      break;
    case "chooser": {
      const options = s.options ?? ["Google", "Microsoft", "Apple"];
      body = (
        <div className="sh-card">
          <b>{s.title ?? "Créer un compte"}</b>
          {options.map((o) => <span key={o} className={`sopt${cx(hl, o.toLowerCase())}`}>Continuer avec {o}</span>)}
          <em>ou</em>
          <span className={`sin${cx(hl, "email")}`}>Adresse e-mail</span>
          <span className="sbtn">Continuer</span>
        </div>
      );
      break;
    }
    case "code":
      body = (
        <div className="sh-card">
          <b>Vérifie ta boîte mail</b>
          <small>Saisis le code à 6 chiffres reçu par e-mail ou SMS</small>
          <div className={`sh-code${cx(hl, "code")}`}>{[4, 8, 1, 5, 2, 9].map((n, i) => <i key={i}>{n}</i>)}</div>
          <span className="sbtn">Valider</span>
        </div>
      );
      break;
    case "profile":
      body = (
        <div className="sh-card">
          <b>{s.title ?? "Dis-nous en plus sur toi"}</b>
          <span className={`sin${cx(hl, "name")}`}>Prénom</span>
          <span className={`sin${cx(hl, "birth")}`}>Date de naissance  jj / mm / aaaa</span>
          <span className="sbtn">Terminer</span>
        </div>
      );
      break;
    case "googleForm":
      body = (
        <div className="sh-card">
          <b>Créer un compte Google</b>
          <div className="sh-row"><span className="sin">Prénom</span><span className="sin">Nom</span></div>
          <span className="sin">Date de naissance</span>
          <span className={`sin${cx(hl, "gmail")}`}>Adresse Gmail  ….@gmail.com</span>
          <span className="sin">Mot de passe</span>
          <span className="sbtn">Suivant</span>
        </div>
      );
      break;
    case "home":
      body = (
        <div className="sh-home">
          <div className="side2"><div className="si2 act">＋ Nouveau chat</div><s /><s style={{ width: "70%" }} /></div>
          <div className="sh-mainh">
            <div className="sh-top" style={{ padding: 0 }}><span className="sp1" /><span className={`sh-av${cx(hl, "avatar")}`}>A</span></div>
            <b style={{ textAlign: "center" }}>Comment puis-je t&apos;aider ?</b>
            <div className={`inp${cx(hl, "input")}`}><span className="grow">Écris ton message ici</span><span style={{ background: "var(--tint)" }}>↑</span></div>
            <span className="sh-ok">✓ Compte prêt</span>
          </div>
        </div>
      );
      break;
    case "projects":
      body = (
        <div className="sh-home">
          <div className="side2"><div className="si2 act">Accueil</div><div className="si2 mu">Modèles</div><div className="si2 mu">Mes projets</div></div>
          <div className="sh-mainh">
            <span className={`sbtn big${cx(hl, "new")}`}>＋ Nouveau projet</span>
            <div className="thumbs" style={{ gridTemplateColumns: "repeat(3,1fr)" }}><i /><i /><i /></div>
            <span className="sh-ok">✓ Compte prêt</span>
          </div>
        </div>
      );
      break;
  }
  return <figure className="shot" style={style} role="img" aria-label={`Maquette de l'écran : ${s.kind}`}><Frame url={s.url}>{body}</Frame></figure>;
}
