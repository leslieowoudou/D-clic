import Link from "next/link";
import { brand } from "@/config";
import { tracks } from "@content/tracks";
import { Logo } from "@/components/Logo";

export default function Home() {
  return (
    <div className="pg one">
      <main>
        <section className="hero">
          <div style={{ display: "flex", justifyContent: "center" }}><span className="logo"><Logo size={64} label={false} /></span></div>
          <h1>{brand.tagline}</h1>
          <p>{brand.description}</p>
          <div className="row" style={{ justifyContent: "center" }}>
            <Link href="/parcours/video-ia" className="btn go">Commencer gratuitement</Link>
            <Link href="/connexion" className="btn">Créer un compte</Link>
          </div>
          <p className="mu" style={{ marginTop: 12 }}>Sans compte, ta progression reste sur cet appareil. Un compte la sauvegarde partout.</p>
        </section>
        <div className="sec" style={{ marginTop: 32 }}><h2>Les parcours</h2><span className="cnt">{tracks.length} parcours</span></div>
        <p className="lead">Une base large, qui s&apos;enrichit à chaque version.</p>
        <div className="grid">
          {tracks.map((t) => {
            const avail = t.status === "available";
            const inner = (
              <>
                <div className="th" style={{ backgroundImage: t.cover ? `linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.7)),url(${t.cover})` : undefined }}>
                  <span className="k">{avail ? "Parcours" : `Bientôt · ${t.release}`}</span><span>{t.emoji} {t.title}</span>
                </div>
                <div className="cb2"><h3>{t.title}</h3><p>{t.summary}</p></div>
              </>
            );
            return avail ? <Link key={t.id} href={`/parcours/${t.slug}`} className="cd">{inner}</Link> : <div key={t.id} className="cd lock">{inner}</div>;
          })}
        </div>
      </main>
    </div>
  );
}
