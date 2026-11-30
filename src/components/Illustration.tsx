import type { CSSProperties, ReactNode } from "react";
import type { Visual } from "@/lib/types";

const Win = ({ url, children }: { url?: string; children: ReactNode }) => (
  <div className="win">
    <div className="wbar"><span className="dot" /><span className="dot" /><span className="dot" />{url && <span className="url">{url}</span>}</div>
    <div className="wbody">{children}</div>
  </div>
);
const Mk = ({ n, style }: { n: number; style?: CSSProperties }) => <span className={`mk${style ? "" : " s"}`} style={style}>{n}</span>;

/** Illustrations HTML/CSS : s'adaptent au thème et à la largeur de l'écran. */
export function Illustration({ v }: { v: Visual }) {
  const tint = v.tint ?? "var(--ac)";
  const css = { "--tint": tint } as CSSProperties;
  switch (v.kind) {
    case "journey":
      return (
        <div className="vis flow" role="img" aria-label="Le parcours : idée, script, images, clips, montage">
          {[["💡", "Idée"], ["📝", "Script"], ["🖼️", "Images"], ["🎬", "Clips"], ["✂️", "Montage"]].map(([e, l], i, a) => (
            <div key={l} style={{ display: "contents" }}>
              <div className="fl"><i>{e}</i>{l}</div>
              {i < a.length - 1 && <span className="fa" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
      );
    case "screen":
      return (
        <div className="vis" role="img" aria-label="Maquette de l'écran de leçon : la leçon, la pratique, la console et la solution">
          <div className="scr">
            <div className="sp"><b>Leçon</b><s /><s /><s style={{ width: "60%" }} /><em>Solution</em></div>
            <div className="sp"><b>Pratique</b><div className="sf">Champs à remplir…</div><div className="sc">Console · vérifications</div></div>
            <Mk n={1} style={{ left: "6px", top: "6px" }} />
            <Mk n={2} style={{ left: "calc(50% + 6px)", top: "6px" }} />
            <Mk n={3} style={{ right: "6px", bottom: "6px" }} />
            <Mk n={4} style={{ left: "6px", bottom: "6px" }} />
          </div>
        </div>
      );
    case "signup":
      return (
        <div className="vis" style={css} role="img" aria-label="Maquette d'une page d'inscription">
          <Win url={v.url}>
            <div className="fm">
              <b style={{ fontSize: 14, textAlign: "center" }}>Créer un compte</b>
              <div className="fi">E-mail ou compte Google</div>
              <div className="fi">Mot de passe / code</div>
              <div className="fb">S&apos;inscrire</div>
            </div>
            <Mk n={1} style={{ right: "10px", top: "-30px" }} />
            <Mk n={2} style={{ left: "calc(50% + 140px)", top: "134px" }} />
            <Mk n={3} style={{ left: "calc(50% + 140px)", top: "58px" }} />
          </Win>
        </div>
      );
    case "chat":
      return (
        <div className="vis" style={css} role="img" aria-label="Maquette d'une conversation avec une IA">
          <Win url={v.url}>
            <div className="bu me">Écris-moi un script de 30 secondes…</div>
            <div className="bu bot">Voici ton script, ligne par ligne :<s /><s style={{ width: "70%" }} /></div>
            <div className="inp">Écris ton message ici <span style={{ background: tint }}>↑</span></div>
          </Win>
        </div>
      );
    case "video":
      return (
        <div className="vis" style={css} role="img" aria-label="Maquette de génération de vidéo dans Gemini">
          <Win url={v.url}>
            <div className="bu me">Anime cette image : zoom avant lent…</div>
            <div className="bu bot"><div className="th2"><span>▶</span><em>Veo</em></div></div>
            <div className="inp">Décris ta vidéo <span style={{ background: tint }}>↑</span></div>
          </Win>
        </div>
      );
    case "timeline":
      return (
        <div className="vis" style={css} role="img" aria-label="Maquette d'un logiciel de montage vidéo">
          <Win url={v.url}>
            <div className="ed2">
              <div className="pv"><span>▶</span></div>
              <div className="ex" style={{ background: tint }}>Exporter</div>
            </div>
            <div className="tl2">
              <div><i style={{ width: "22%", background: "#6366f1" }} /><i style={{ width: "28%", background: "#12b76a" }} /><i style={{ width: "30%", background: "#f59e0b" }} /></div>
              <div><i style={{ width: "70%", background: "#ec4899" }} /></div>
              <div><i style={{ width: "40%", background: "#06b6d4" }} /><i style={{ width: "30%", background: "#06b6d4" }} /></div>
            </div>
          </Win>
        </div>
      );
    case "tourChat": {
      const [nouvelle = "Nouvelle discussion", histo = "Historique", saisie = "Écris ton message", ajout = "+"] = v.labels ?? [];
      return (
        <div className="vis" style={css} role="img" aria-label="Maquette de l'interface : nouvelle discussion, historique, zone de message, bouton d'ajout">
          <Win url={v.url}>
            <div className="tour">
              <div className="side2">
                <div className="si2 act"><Mk n={1} />＋ {nouvelle}</div>
                <div className="si2 mu"><Mk n={2} />{histo}</div>
                <s /><s style={{ width: "70%" }} /><s style={{ width: "85%" }} />
              </div>
              <div className="main2">
                <div className="bu me">Bonjour !</div>
                <div className="bu bot">Bonjour, comment puis-je t'aider ?</div>
                <div className="inp"><span className="plus"><Mk n={4} />{ajout}</span><span className="grow"><Mk n={3} />{saisie}</span><span style={{ background: tint }}>↑</span></div>
              </div>
            </div>
          </Win>
        </div>
      );
    }
    case "tourEdit":
      return (
        <div className="vis" style={css} role="img" aria-label="Maquette de CapCut : médias, aperçu, pistes, exporter">
          <Win url={v.url}>
            <div className="ed2" style={{ alignItems: "center" }}>
              <b style={{ fontSize: 13 }}>Mon projet</b>
              <div className="ex" style={{ background: tint, display: "flex", gap: 6, alignItems: "center" }}><Mk n={4} />Exporter</div>
            </div>
            <div className="tour">
              <div className="side2"><div className="si2 mu"><Mk n={1} />Médias</div><div className="thumbs"><i /><i /><i /><i /></div></div>
              <div className="main2"><div className="pv" style={{ width: "100%" }}><span>▶</span><Mk n={2} style={{ left: 8, top: 8 }} /></div></div>
            </div>
            <div className="tl2" style={{ position: "relative", paddingLeft: 30 }}>
              <Mk n={3} style={{ left: 0, top: 18 }} />
              <div><i style={{ width: "22%", background: "#6366f1" }} /><i style={{ width: "28%", background: "#12b76a" }} /><i style={{ width: "30%", background: "#f59e0b" }} /></div>
              <div><i style={{ width: "70%", background: "#ec4899" }} /></div>
            </div>
          </Win>
        </div>
      );
    case "plans":
      return (
        <div className="vis plans" role="img" aria-label="Comparaison : gratuit, abonnement, formule pro">
          {[["Gratuit", "0 €", 25], ["Abonnement", "≈ 8 à 20 $/mois", 70], ["Pro", "≈ 100 $ et plus", 100]].map(([t, p, n]) => (
            <div key={t as string} className="pl"><b>{t}</b><span className="mu">{p}</span><div className="mt"><i style={{ width: `${n}%` }} /></div><span className="mu">usage possible</span></div>
          ))}
        </div>
      );
  }
}
