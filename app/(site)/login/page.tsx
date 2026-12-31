import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { Suspense } from "react";

import arrowBack from "@/assets/icon/arrow_back.svg";
import google from "@/assets/logo/google.svg";
import { authClient } from "@/lib/auth";
import {
  getLoginReturnPath,
  loginAttemptCookie,
  readLoginAttempt,
} from "@/lib/login-return";

const googleLoginErrors: Record<string, string> = {
  "OAUTH-001": "Google 로그인이 취소되었습니다. 다시 시도할 수 있어요.",
  "OAUTH-002":
    "로그인 요청이 만료되었거나 유효하지 않습니다. 다시 로그인해 주세요.",
  "OAUTH-003": "Google 계정 정보를 확인하지 못했습니다.",
  "AUTH-004": "이용이 제한된 계정입니다.",
};

const googleButtonClassName =
  "flex h-16 w-full items-center justify-center gap-4 rounded-[10px] border border-gray-20 bg-gray-00 px-4 py-6";

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <main className="grid min-h-[calc(100dvh-var(--spacing)*25)] place-items-center px-4 pb-25">
      <Suspense>
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function LoginContent({
  searchParams,
}: Pick<PageProps<"/login">, "searchParams">) {
  const { from, next, authError } = await searchParams;
  const lastAttempt =
    typeof authError === "string"
      ? readLoginAttempt((await cookies()).get(loginAttemptCookie)?.value)
      : null;
  const fromApply =
    from === "apply" || (from === undefined && lastAttempt?.fromApply);
  const returnTo = getLoginReturnPath(next) ?? lastAttempt?.returnTo;
  const errorMessage =
    typeof authError === "string"
      ? Object.hasOwn(googleLoginErrors, authError)
        ? googleLoginErrors[authError]
        : "로그인 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요."
      : null;
  const buttonLabel = (
    <>
      <Image src={google} alt="" />
      <span className="text-xl font-semibold text-gray-50">
        Google로 계속하기
      </span>
    </>
  );

  return (
    <div className="flex w-full max-w-130 flex-col items-center gap-8">
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-[28px] font-bold text-gray-70">
          <span className="text-primary-60">
            {fromApply ? "아이디어를 현실로" : "코테이토"}
          </span>
          {fromApply ? " 만들 팀원을 찾습니다." : "에 오신 걸 환영합니다"}
        </h1>
        <p className="text-lg text-gray-50">
          {fromApply
            ? "구글 계정으로 로그인하고 지원서를 작성해 주세요."
            : "구글 계정으로 간편하게 로그인해 주세요."}
        </p>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-4">
        <form action="/login/start" method="post" className="w-full">
          {returnTo && <input type="hidden" name="returnTo" value={returnTo} />}
          {fromApply && <input type="hidden" name="from" value="apply" />}
          <button
            type="submit"
            disabled={!authClient}
            className={googleButtonClassName}
          >
            {buttonLabel}
          </button>
        </form>
        {errorMessage && (
          <p role="alert" className="text-error-60">
            {errorMessage}
          </p>
        )}
        {fromApply && (
          <Link
            href="/apply"
            className="flex items-center justify-center gap-2 text-lg text-gray-50"
          >
            <Image src={arrowBack} alt="" />
            모집 공고로 돌아가기
          </Link>
        )}
      </div>
    </div>
  );
}
