import { NextResponse } from "next/server";

import { AUTH_API_ORIGIN, authClient } from "@/lib/auth";
import { getLoginReturnPath, loginAttemptCookie } from "@/lib/login-return";

export async function POST(request: Request) {
  const site = request.headers.get("Sec-Fetch-Site");
  if (site && site !== "same-origin") {
    return new NextResponse(null, { status: 403 });
  }

  if (!authClient) {
    return new NextResponse(null, {
      status: 303,
      headers: { Location: "/login?authError=COMMON-005" },
    });
  }

  const form = await request.formData();
  const fromApply = form.get("from") === "apply";
  const returnTo =
    getLoginReturnPath(form.get("returnTo")) ??
    (fromApply ? "/apply" : "/mypage");

  const url = new URL("/oauth2/authorization/google", AUTH_API_ORIGIN);
  url.searchParams.set("client", authClient);
  url.searchParams.set("returnTo", "/mypage/login-complete");

  const response = NextResponse.redirect(url, 303);
  response.cookies.set(
    loginAttemptCookie,
    JSON.stringify({ returnTo, fromApply }),
    {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    },
  );
  return response;
}
