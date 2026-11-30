"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { brand } from "@/config";
import { useStore } from "@/lib/store";
import { getSupabase, supabaseEnabled } from "@/lib/supabase/client";

export function AuthForm() {
  return <div className="au">{supabaseEnabled ? <CloudAuth /> : <DeviceProfile />}</div>;
}

/** Sans compte en ligne : un simple prénom, rangé sur cet appareil. Aucune fausse « connexion ». */
function DeviceProfile() {
  const router = useRouter();
  const { state, setDisplayName } = useStore();
  const [name, setName] = useState("");
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setErr("Entre ton prénom.");
    setDisplayName(name.trim());
    router.push("/parcours");
  };

  return (
    <form onSubmit={submit} className="ac" noValidate>
      <h1>Ton profil sur cet appareil</h1>
      <div className="card">
        <p>Pour l&apos;instant, {brand.name} n&apos;a pas de compte en ligne. Ton <b>prénom</b> et ta <b>progression</b> sont enregistrés dans ce navigateur, sans mot de passe. Ils ne te suivront pas sur un autre appareil.</p>
        {state.displayName
          ? <p className="okt">Ton profil : <b>{state.displayName}</b>. <Link href="/parcours" style={{ textDecoration: "underline" }}>Continuer</Link></p>
          : <>
              <label>Prénom<input type="text" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} /></label>
              {err && <p role="alert" className="err">{err}</p>}
              <button className="btn go">Créer mon profil</button>
            </>}
      </div>
    </form>
  );
}

/** Compte en ligne : un code à 6 chiffres reçu par e-mail (fiable même quand le mail s'ouvre dans une autre appli). */
function CloudAuth() {
  const router = useRouter();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [step, setStep] = useState<"form" | "code">("form");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const signup = mode === "signup";

  const sendCode = async () => {
    setMsg(null);
    setBusy(true);
    const { error } = await getSupabase()!.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { shouldCreateUser: signup, data: signup ? { name: name.trim() } : undefined },
    });
    setBusy(false);
    if (error) {
      setMsg({
        ok: false,
        text: error.status === 429 ? "Trop de demandes : attends une minute avant de réessayer."
          : !signup && (error.status === 400 || error.status === 422) ? "Aucun compte avec cet e-mail : passe par « Inscription »."
          : "Impossible d'envoyer le code. Réessaie dans un instant.",
      });
      return false;
    }
    setWait(60);
    return true;
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setMsg({ ok: false, text: "Entre une adresse e-mail valide." });
    if (signup && !name.trim()) return setMsg({ ok: false, text: "Entre ton prénom." });
    if (signup && !age) return setMsg({ ok: false, text: `Coche la case : ${brand.minAge} ans ou plus, ou accord d'un parent.` });
    if (await sendCode()) { setStep("code"); setCode(""); }
  };

  const submitCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = code.replace(/\s/g, "");
    if (!/^\d{6,10}$/.test(token)) return setMsg({ ok: false, text: "Saisis le code reçu par e-mail (des chiffres uniquement)." });
    setMsg(null);
    setBusy(true);
    const { error } = await getSupabase()!.auth.verifyOtp({ email: email.trim().toLowerCase(), token, type: "email" });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: "Code incorrect ou expiré. Vérifie-le, ou demande un nouveau code." });
    router.push("/parcours");
  };

  if (step === "code")
    return (
      <form onSubmit={submitCode} className="ac" noValidate>
        <h1>Saisis ton code</h1>
        <div className="card">
          <p>Nous avons envoyé un code à <b>{email.trim()}</b>. Ouvre ta boîte mail (regarde aussi dans les courriers indésirables) et recopie-le ici.</p>
          <label>Code à 6 chiffres
            <input className="codein" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={10} value={code} onChange={(e) => setCode(e.target.value)} autoFocus />
          </label>
          {msg && <p role="alert" className={msg.ok ? "okt" : "err"}>{msg.text}</p>}
          <button className="btn go" disabled={busy}>{busy ? "Vérification…" : "Valider"}</button>
          <div className="row">
            <button type="button" className="btn sm" disabled={busy || wait > 0} onClick={() => void sendCode().then((ok) => ok && setMsg({ ok: true, text: "Nouveau code envoyé." }))}>
              {wait > 0 ? `Renvoyer le code (${wait} s)` : "Renvoyer le code"}
            </button>
            <button type="button" className="btn sm" onClick={() => { setStep("form"); setMsg(null); }}>Changer d&apos;adresse</button>
          </div>
        </div>
      </form>
    );

  return (
    <form onSubmit={submitForm} className="ac" noValidate>
      <h1>{signup ? "Crée ton compte" : "Content de te revoir"}</h1>
      <div className="seg">
        {(["signup", "login"] as const).map((m) => (
          <button type="button" key={m} className={`st${mode === m ? " on" : ""}`} onClick={() => { setMode(m); setMsg(null); }}>{m === "signup" ? "Inscription" : "Connexion"}</button>
        ))}
      </div>
      <div className="card">
        {signup && <label>Prénom<input type="text" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} /></label>}
        <label>E-mail<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        {signup && (
          <label className="tick"><input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} /> J&apos;ai {brand.minAge} ans ou plus, ou j&apos;ai l&apos;accord d&apos;un parent.</label>
        )}
        {msg && <p role="alert" className={msg.ok ? "okt" : "err"}>{msg.text}</p>}
        <button className="btn go" disabled={busy}>{busy ? "Envoi…" : "Recevoir mon code"}</button>
      </div>
      <p className="mu">Pas de mot de passe : on t&apos;envoie un code à 6 chiffres par e-mail. Ta progression est sauvegardée en ligne.</p>
    </form>
  );
}
