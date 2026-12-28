import Image from "next/image";

import extIcon from "@/assets/icon/ext.svg";

// 홈페이지 보기 링크 주소 (일단 임시로 코테이토 주소 넣어둠)
const HOMEPAGE_URL = "https://www.cotato.kr/";

type AdminHeaderProps = {
  breadcrumbs: string[]; // 지금 위치 (예: ["지원서 열람", "지원자 리스트"])
  userName: string; // 로그인한 사람 이름 (나중에 API로 연결)
  userRole: string; // 권한 (예: 운영진)
};

export function AdminHeader({
  breadcrumbs,
  userName,
  userRole,
}: AdminHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 [contain:inline-size] items-center justify-between gap-6 border-b border-gray-10 bg-gray-00 px-12">
      <p className="min-w-0 overflow-hidden text-sm text-ellipsis whitespace-pre text-gray-40">
        {breadcrumbs.join("  /  ")}
      </p>

      <div className="flex min-w-0 items-center gap-6 whitespace-nowrap">
        <a
          href={HOMEPAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-1 rounded-sm text-sm text-gray-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-60"
        >
          홈페이지 보기
          <Image src={extIcon} alt="" />
        </a>

        <div className="flex min-w-0 items-center gap-2">
          {/* 이름 뒤 두 글자 (예: 김도윤 → 도윤) */}
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-20 text-xs font-bold text-primary-60"
          >
            {userName.slice(-2)}
          </span>
          <p className="min-w-0 truncate text-sm font-semibold text-gray-60">
            {userName} · {userRole}
          </p>
        </div>
      </div>
    </header>
  );
}
