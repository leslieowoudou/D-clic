import { createClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";

/** Droit à l'effacement : supprime le compte et, en cascade, toute sa progression. */
export async function POST(req: NextRequest) {
  const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env;
  if (!url || !key) return NextResponse.json({ error: "Comptes non configurés" }, { status: 503 });
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer /, "");
  if (!token) return NextResponse.json({ error: "Connexion requise" }, { status: 401 });
  const admin = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return NextResponse.json({ error: "Session invalide" }, { status: 401 });
  const { error: delErr } = await admin.auth.admin.deleteUser(data.user.id);
  if (delErr) return NextResponse.json({ error: "Échec de la suppression" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
