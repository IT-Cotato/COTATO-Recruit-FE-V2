import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import arrowBack from "@/assets/icon/arrow_back.svg";
import google from "@/assets/logo/google.svg";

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
  const { from } = await searchParams;
  const fromApply = from === "apply";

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
        <button className="flex h-16 w-full items-center justify-center gap-4 rounded-[10px] border border-gray-20 bg-gray-00 px-4 py-6">
          <Image src={google} alt="" />
          <span className="text-xl font-semibold text-gray-50">
            Google로 계속하기
          </span>
        </button>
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
