import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function getTestUsers() {
  return [
    {
      key: process.env.TEST_USER_1_KEY,
      email: process.env.TEST_USER_1_EMAIL,
      password: process.env.TEST_USER_1_PASSWORD,
    },
    {
      key: process.env.TEST_USER_2_KEY,
      email: process.env.TEST_USER_2_EMAIL,
      password: process.env.TEST_USER_2_PASSWORD,
    },
  ];
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");

  const redirectTo = request.nextUrl.clone();
  redirectTo.search = "";

  const testUser = key ? getTestUsers().find((u) => u.key && u.email && u.password && u.key === key) : undefined;

  if (!testUser) {
    redirectTo.pathname = "/login";
    return NextResponse.redirect(redirectTo);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: testUser.email,
    password: testUser.password,
  });

  redirectTo.pathname = error ? "/login" : "/program";
  return NextResponse.redirect(redirectTo);
}
