"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Field, Lesson, Step, Tool, Track } from "@/lib/types";
import { useStore } from "@/lib/store";
import { renderTemplate } from "@/lib/template";
import { runRules, type CheckResult } from "@/lib/checks";
import { isUnlocked, trackProgressPct } from "@/lib/progress";
import { canAccess } from "@/lib/access";
import { Logo } from "./Logo";
import { Illustration } from "./Illustration";
import { StepShot } from "./StepShot";
import { Icon } from "./Icon";
import { Markdown } from "./Markdown";
import { SyncBadge } from "./SyncBadge";
import { ThemeToggle } from "./ThemeToggle";
import { ToolLinks } from "./ToolLinks";

const KIND: Record<Step["type"], string> = { read: "Lecture", quiz: "Quiz", prompt: "Prompt", paste: "Résultat", checklist: "Checklist" };

export function LessonPlayer({ track, lesson, tools }: { track: Track; lesson: Lesson; tools: Tool[] }) {
  const { ready, state, plan, updateLesson, setProject } = useStore();
  const router = useRouter();
  const [tab, setTab] = useState<"q" | "s">("q");
  const [console_, setConsole] = useState(true);
  const [copied, setCopied] = useState(false);

  const index = track.lessons.findIndex((l) => l.id === lesson.id);
  const lp = state.lessons[lesson.id];
  const step = Math.min(lp?.step ?? 0, lesson.steps.length - 1);
  const current = lesson.steps[step];
  useEffect(() => { setCopied(false); setTab("q"); }, [step]);

  const prompt = useMemo(
    () => (current.type === "prompt" ? renderTemplate(current.template, state.project) : ""),
    [current, state.project],
  );

  const top = (right?: boolean) => (
    <header className="top">
      <div className="tl">
        <Link href="/parcours" className="logo" aria-label="Tableau de bord"><Logo label={false} /></Link>
        <span className="sep" />
        <Link href={`/parcours/${track.slug}`} className="pill"><Icon n="list" /><span>{track.title}</span></Link>
        {right && <span className="lt">{lesson.title} ({step + 1} / {lesson.steps.length})</span>}
      </div>
      <div className="tr"><ThemeToggle /></div>
    </header>
  );

  if (!ready) return <div className="lw">{top()}<p className="mu" style={{ padding: 24 }}>Chargement…</p></div>;

  const gate = (title: string, text: string) => (
    <div className="lw">{top()}<div className="pg one"><div className="card"><h1 className="ph" style={{ fontSize: 24 }}>{title}</h1><p className="mu">{text}</p><div><Link href={`/parcours/${track.slug}`} className="btn">Retour au parcours</Link></div></div></div></div>
  );
  if (!canAccess(lesson, plan)) return gate("Leçon Premium", "Cette leçon sera disponible avec l'offre Premium.");
  if (!isUnlocked(track, index, state)) return gate("Termine d'abord la leçon précédente", "Les leçons se débloquent dans l'ordre.");

  const quizAnswer = lp?.quiz[current.id];
  const ticks = lp?.ticks[current.id] ?? [];
  const checks: CheckResult[] = current.type === "paste" ? runRules(current.rules, state.project[current.field] ?? "", state.project) : [];

  const blocker = ((): string => {
    switch (current.type) {
      case "read": return "";
      case "quiz": return quizAnswer === current.answer ? "" : "Choisis la bonne réponse pour continuer.";
      case "prompt": return current.fields.some((f) => f.required && !(state.project[f.id] ?? "").trim()) ? "Remplis les champs obligatoires (*) pour continuer." : "";
      case "paste": {
        const n = checks.filter((c) => c.ok).length;
        return n >= current.minPassed ? "" : `Il faut au moins ${current.minPassed} vérifications sur ${checks.length}.`;
      }
      case "checklist": return current.items.every((_, i) => ticks.includes(i)) ? "" : "Coche toutes les cases pour continuer.";
    }
  })();

  const last = step === lesson.steps.length - 1;
  const goTo = (i: number) => updateLesson(lesson.id, (p) => ({ ...p, step: i }));
  const reachable = lp?.done ? lesson.steps.length - 1 : Math.max(0, lesson.steps.findIndex((s) => !lp?.doneSteps.includes(s.id)));
  const maxStep = lesson.steps.findIndex((s) => !lp?.doneSteps.includes(s.id)) === -1 ? lesson.steps.length - 1 : reachable;

  const next = () => {
    updateLesson(lesson.id, (p) => ({
      ...p,
      doneSteps: p.doneSteps.includes(current.id) ? p.doneSteps : [...p.doneSteps, current.id],
      step: last ? p.step : step + 1,
      done: p.done || last,
    }));
    if (last) router.push(`/parcours/${track.slug}?fini=${lesson.slug}`);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt); setCopied(true); setTimeout(() => setCopied(false), 1400); } catch { setCopied(false); }
  };
  const done = lp?.doneSteps.includes(current.id);
  const hasSolution = current.type === "quiz" || current.type === "paste";

  return (
    <div className="lw">
      <header className="top">
        <div className="tl">
          <Link href="/parcours" className="logo" aria-label="Tableau de bord"><Logo label={false} /></Link>
          <span className="sep" />
          <Link href={`/parcours/${track.slug}`} className="pill"><Icon n="list" /><span>{track.title}</span></Link>
          <button className="ib" aria-label="Étape précédente" disabled={step === 0} onClick={() => goTo(step - 1)}><Icon n="l" /></button>
          <button className="ib" aria-label="Étape suivante" disabled={step >= maxStep || step >= lesson.steps.length - 1} onClick={() => goTo(step + 1)}><Icon n="r" /></button>
          <span className="lt">{lesson.title} ({step + 1} / {lesson.steps.length})</span>
        </div>
        <div className="tr"><SyncBadge /><ThemeToggle /><span className="pro">{trackProgressPct(track, state)} %</span></div>
      </header>

      {current.type === "read" ? (
        /* Leçon de lecture : un seul panneau, ni console ni solution. */
        <div className="split solo">
          <section className="pn">
            <div className="stabs">
              {lesson.steps.map((s, i) => (
                <button key={s.id} className={`st${i === step ? " on" : ""}${lp?.doneSteps.includes(s.id) ? " ok" : ""}`} disabled={i > maxStep} onClick={() => goTo(i)}>{s.title}</button>
              ))}
            </div>
            <div className="pb">
              <div className="ph"><h1>{current.title}</h1>{done && <Icon n="ck" s={24} />}</div>
              <Left step={current} tools={tools} />
            </div>
            <div className="ft">
              <span className="mu">Étape {step + 1} sur {lesson.steps.length}</span>
              <div>
                <button className="btn" onClick={() => (step ? goTo(step - 1) : router.push(`/parcours/${track.slug}`))}>{step ? "Retour" : "Parcours"}</button>
                <button className="btn go" onClick={next}>{last ? "Terminer la leçon ✓" : "Continuer"}</button>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="split">
          <section className="pn">
            {hasSolution && (
              <div className="tabs">
                <button className={`tb${tab === "q" ? " on" : ""}`} onClick={() => setTab("q")}><Icon n="doc" />Leçon</button>
                <button className={`tb${tab === "s" ? " on" : ""}`} onClick={() => setTab("s")}><Icon n="bulb" />Solution</button>
              </div>
            )}
            <div className="pb">
              <div className="ph"><h1>{current.title}</h1>{done && <Icon n="ck" s={24} />}</div>
              {tab === "q" || !hasSolution ? <Left step={current} tools={tools} /> : <Solution step={current} onExample={(f, v) => { setProject(f, v); setTab("q"); }} />}
            </div>
          </section>

          <section className="pn">
            <div className="rh"><span>{KIND[current.type]}</span><span className="auto">Enregistré</span></div>
            <div className="stabs">
              {lesson.steps.map((s, i) => (
                <button key={s.id} className={`st${i === step ? " on" : ""}${lp?.doneSteps.includes(s.id) ? " ok" : ""}`} disabled={i > maxStep} onClick={() => goTo(i)}>{s.title}</button>
              ))}
            </div>
            <div className="ed">
              <Right
                step={current} tools={tools} project={state.project} prompt={prompt} copied={copied} onCopy={copy} onField={setProject}
                quizAnswer={quizAnswer} onQuiz={(i) => updateLesson(lesson.id, (p) => ({ ...p, quiz: { ...p.quiz, [current.id]: i } }))}
                ticks={ticks}
                onTick={(i, on) => updateLesson(lesson.id, (p) => {
                  const set = new Set(p.ticks[current.id] ?? []);
                  if (on) set.add(i); else set.delete(i);
                  return { ...p, ticks: { ...p.ticks, [current.id]: [...set] } };
                })}
              />
            </div>
            {console_ && (
              <div className="con">
                {checks.length > 0 && <p className="mu">Vérifications automatiques de ton résultat :</p>}
                {checks.map((c) => (
                  <div key={c.label} className={`ck ${c.ok ? "ok" : "no"}`}><b>{c.ok ? "✓" : "✗"}</b><div>{c.label}{!c.ok && <div className="mu">{c.tip}</div>}</div></div>
                ))}
                <p className="mu" aria-live="polite">{blocker || "Tout est bon : tu peux continuer."}</p>
              </div>
            )}
            <div className="ft">
              <button className="cbtn" onClick={() => setConsole(!console_)} title="Affiche ou masque les vérifications et conseils">Console <Icon n={console_ ? "dn" : "up"} s={16} /></button>
              <div>
                <button className="btn" onClick={() => (step ? goTo(step - 1) : router.push(`/parcours/${track.slug}`))}>{step ? "Retour" : "Parcours"}</button>
                <button className="btn go" disabled={!!blocker} onClick={next}>{last ? "Terminer la leçon ✓" : "Continuer"}</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function Media({ step }: { step: Extract<Step, { type: "read" }> }) {
  const imgs = step.media?.filter((m) => m.kind === "image") ?? [];
  const vids = step.media?.filter((m) => m.kind === "video") ?? [];
  return (
    <>
      {imgs.length > 0 && (
        <div className="card">
          <h2>Un exemple</h2>
          <div className="gal">
            {imgs.map((m) => (
              <figure key={m.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.src} alt={m.alt} loading="lazy" /><figcaption>{m.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
      {vids.map((m) => (
        <div className="card" key={m.src}>
          {m.caption && <p className="mu">{m.caption}</p>}
          <video src={m.src} controls playsInline preload="none" aria-label={m.alt} />
        </div>
      ))}
    </>
  );
}

function Left({ step, tools }: { step: Step; tools: Tool[] }) {
  switch (step.type) {
    case "read":
      return (
        <>
          {step.visual && <Illustration v={step.visual} />}
          {step.body && <Markdown>{step.body}</Markdown>}
          {step.cards && (
            <div className="cards">
              {step.cards.map((c) => (
                <div key={c.title} className="cardi">
                  <span className="em" aria-hidden="true">{c.emoji}</span>
                  {c.badge && <span className="bdg">{c.badge}</span>}
                  <b>{c.title}</b><p>{c.text}</p>
                </div>
              ))}
            </div>
          )}
          {step.steps && (
            <ol className="proc">
              {step.steps.map((s, i) => (
                <li key={i} className={s.shot ? "has" : undefined}><span className="n">{i + 1}</span><span className="t"><b>{s.emoji ? `${s.emoji} ` : ""}{s.title}</b>{s.text && <span>{s.text}</span>}{s.link && <a className="btn sm lnk" href={s.link.url} target="_blank" rel="noopener noreferrer">{s.link.label} ↗</a>}</span>{s.shot && <StepShot s={s.shot} />}</li>
              ))}
            </ol>
          )}
          <Media step={step} />
        </>
      );
    case "quiz": return <><p>{step.question}</p><p className="mu">Choisis ta réponse dans l&apos;éditeur à droite.</p></>;
    case "prompt": return <p>{step.intro ?? "Remplis les champs dans l'éditeur à droite : ton prompt se construit tout seul. Copie-le ensuite dans l'outil d'IA."}</p>;
    case "paste": return <p>{step.intro ?? "Colle à droite le résultat donné par l'IA. Des vérifications simples t'indiquent si c'est bon."}</p>;
    case "checklist": return <>{step.body && <Markdown>{step.body}</Markdown>}{step.tools && <ToolLinks ids={step.tools} tools={tools} />}</>;
  }
}

function Solution({ step, onExample }: { step: Step; onExample: (field: string, v: string) => void }) {
  if (step.type === "quiz") return <><p><b>Bonne réponse :</b> {step.options[step.answer]}</p><p>{step.explanation}</p></>;
  if (step.type === "paste")
    return (
      <>
        <p>Voici un exemple de résultat attendu :</p>
        <pre>{step.example}</pre>
        <div><button className="btn sm" onClick={() => onExample(step.field, step.example)}>Charger cet exemple</button></div>
      </>
    );
  return <p className="mu">Pas de solution unique ici : c&apos;est ton projet. Avance à ton rythme.</p>;
}

function Right(p: {
  step: Step; tools: Tool[]; project: Record<string, string>; prompt: string; copied: boolean; onCopy: () => void;
  onField: (k: string, v: string) => void; quizAnswer?: number; onQuiz: (i: number) => void; ticks: number[]; onTick: (i: number, on: boolean) => void;
}) {
  const s = p.step;
  switch (s.type) {
    case "read":
      return <div className="empty"><Icon n="doc" s={28} /><p>Rien à saisir ici.</p><p className="mu">Lis la leçon à gauche, puis clique sur Continuer.</p></div>;
    case "quiz":
      return (
        <>
          {s.options.map((o, i) => {
            const picked = p.quizAnswer === i;
            return <button key={i} className={`opt${picked ? (i === s.answer ? " ok" : " no") : ""}`} onClick={() => p.onQuiz(i)}>{o}</button>;
          })}
          {p.quizAnswer !== undefined && (
            <p className={p.quizAnswer === s.answer ? "okt" : "mu"}>{p.quizAnswer === s.answer ? `Exact. ${s.explanation}` : "Pas tout à fait, essaie encore."}</p>
          )}
        </>
      );
    case "prompt":
      return (
        <>
          {s.fields.map((f) => <FieldInput key={f.id} f={f} value={p.project[f.id] ?? f.default ?? ""} onChange={(v) => p.onField(f.id, v)} />)}
          <div className="card">
            <h2>Ton prompt</h2>
            <pre data-testid="prompt-output">{p.prompt}</pre>
            <div className="row">
              <button className="btn pr" onClick={p.onCopy}>{p.copied ? "Copié ✓" : "Copier le prompt"}</button>
              {s.tools.map((id) => {
                const t = p.tools.find((x) => x.id === id);
                return t && <a key={id} className="btn sm" href={t.url} target="_blank" rel="noopener noreferrer">Ouvrir {t.name} ↗</a>;
              })}
            </div>
          </div>
          <ToolNotes ids={s.tools} tools={p.tools} />
        </>
      );
    case "paste":
      return (
        <>
          <label>Ton résultat
            <textarea style={{ minHeight: 260 }} placeholder={s.placeholder} value={p.project[s.field] ?? ""} onChange={(e) => p.onField(s.field, e.target.value)} />
          </label>
          <div><button className="btn sm" onClick={() => p.onField(s.field, s.example)}>Charger un exemple</button></div>
        </>
      );
    case "checklist":
      return (
        <>
          {s.items.map((it, i) => (
            <label key={it} className="tick"><input type="checkbox" checked={p.ticks.includes(i)} onChange={(e) => p.onTick(i, e.target.checked)} /> {it}</label>
          ))}
        </>
      );
  }
}

function ToolNotes({ ids, tools }: { ids: string[]; tools: Tool[] }) {
  const list = tools.filter((t) => ids.includes(t.id) && t.accessNote);
  return <>{list.map((t) => <p key={t.id} className="mu"><b>{t.name} :</b> {t.accessNote} <i>({t.verifiedAt ? `vérifié le ${new Date(t.verifiedAt).toLocaleDateString("fr-FR")}` : "à vérifier"})</i></p>)}</>;
}

function FieldInput({ f, value, onChange }: { f: Field; value: string; onChange: (v: string) => void }) {
  const label = <>{f.label}{f.required && <span aria-hidden="true"> *</span>}</>;
  if (f.type === "chips")
    return (
      <div>
        <div className="mu" style={{ marginBottom: 6 }}>{label}</div>
        <div className="chips">{f.options?.map((o) => <button key={o} className={`chip${value === o ? " on" : ""}`} aria-pressed={value === o} onClick={() => onChange(o)}>{o}</button>)}</div>
      </div>
    );
  return (
    <label>
      {label}
      {f.type === "area" ? <textarea value={value} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />
        : f.type === "select" ? <select value={value} onChange={(e) => onChange(e.target.value)}>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
        : <input type="text" value={value} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />}
      {f.help && <span className="mu">{f.help}</span>}
    </label>
  );
}
