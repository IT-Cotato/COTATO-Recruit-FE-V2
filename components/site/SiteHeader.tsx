import Image from "next/image";
import Link from "next/link";

import cotatoLogo from "@/assets/logo/cotato.svg";
import logo from "@/assets/logo/logo.png";

type SiteHeaderProps = {
  viewer?: { isAdmin: boolean; signOut: () => Promise<void> } | null;
};

const menuClassName = "text-lg font-semibold text-gray-70";

export function SiteHeader({ viewer }: SiteHeaderProps) {
  return (
    <header className="flex h-25 w-full items-center justify-between bg-gray-00 px-39">
      <Link href="/" className="flex items-center justify-center gap-4">
        <Image src={logo} alt="코테이토 로고" />
        <Image src={cotatoLogo} alt="코테이토 홈" />
      </Link>

      <nav
        aria-label="주 메뉴"
        className="flex items-center justify-center gap-16"
      >
        <Link href="/apply" className={menuClassName}>
          지원하기
        </Link>
        <Link href="/faq" className={menuClassName}>
          FAQ
        </Link>
        {viewer && (
          <Link href="/mypage" className={menuClassName}>
            마이페이지
          </Link>
        )}
        {viewer?.isAdmin && (
          <Link href="/admin/applications" className={menuClassName}>
            ADMIN
          </Link>
        )}
        {viewer ? (
          <form action={viewer.signOut}>
            <button type="submit" className={menuClassName}>
              로그아웃
            </button>
          </form>
        ) : (
          <Link href="/login" className={menuClassName}>
            로그인
          </Link>
        )}
      </nav>
    </header>
  );
}
