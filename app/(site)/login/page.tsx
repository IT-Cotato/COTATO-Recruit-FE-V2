import Image from "next/image";
import google from "@/assets/logo/google.png";

export default function LoginPage() {
  return (
    <main className="grid min-h-[calc(100dvh-var(--spacing)*25)] place-items-center px-4 pb-25">
      <div className="flex w-full max-w-130 flex-col items-center gap-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <h1 className="text-[28px] font-bold text-gray-70"><span className="font-bold text-primary-60">코테이토</span>에 오신 걸 환영합니다</h1>
          <p className="text-lg text-gray-50">구글 계정으로 간편하게 로그인해 주세요.</p>
        </div>
        <button className="flex w-full h-16 items-center justify-center rounded-[10px] border border-gray-20 px-4 py-6 gap-4 bg-gray-00">
           <Image src={google} alt="구글 로그인" />
           <p className="text-xl font-semibold text-gray-50">Google로 계속하기</p>
        </button>
      </div>
    </main>
  );
}
