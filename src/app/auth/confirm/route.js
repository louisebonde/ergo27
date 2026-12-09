import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  const redirectTo = request.nextUrl.clone();
  redirectTo.search = "";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      redirectTo.pathname = "/mit-program";
      redirectTo.searchParams.set("login", "success");
      return NextResponse.redirect(redirectTo);
    }
  }

  redirectTo.pathname = "/login";
  return NextResponse.redirect(redirectTo);
}
