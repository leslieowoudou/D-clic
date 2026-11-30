import { NextResponse, type NextRequest } from "next/server";
import { getServerSupabase } from "@/lib/supabase/server";

/** Reçoit le lien magique de l'e-mail et ouvre la session. */
export async function GET(req: NextRequest) {
  const { searchParams, origin } = req.nextUrl;
  const code = searchParams.get("code");
  if (code && process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const sb = await getServerSupabase();
    const { error } = await sb.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}/parcours`);
  }
  return NextResponse.redirect(`${origin}/connexion?erreur=lien`);
}
