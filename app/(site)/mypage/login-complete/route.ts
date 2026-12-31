import { type NextRequest, NextResponse } from "next/server";

import { loginAttemptCookie, readLoginAttempt } from "@/lib/login-return";

export function GET(request: NextRequest) {
  const attempt = readLoginAttempt(
    request.cookies.get(loginAttemptCookie)?.value,
  );
  const response = new NextResponse(null, {
    status: 303,
    headers: {
      Location: attempt?.returnTo ?? "/mypage",
      "Cache-Control": "no-store",
    },
  });
  response.cookies.set(loginAttemptCookie, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
