"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import logoutIcon from "@/assets/icon/logout.svg";
import chevDownIcon from "@/assets/icon/chevDown.svg";
import cotatoLogo from "@/assets/logo/cotato.svg";
import { cn } from "@/lib/utils";

// 1. 메뉴 목록
const menus = [
  { label: "지원서 열람", href: "/admin/applications" },
  {
    label: "모집 관리",
    children: [
      { label: "모집 공고 관리", href: "/admin/recruitments" },
      { label: "자기소개서 관리", href: "/admin/recruitments/forms" },
      { label: "모집 안내 메일", href: "/admin/recruitments/emails" },
    ],
  },
  {
    label: "합격자 관리",
    children: [
      { label: "합격자 선정", href: "/admin/results" },
      { label: "발표 관리", href: "/admin/results/announcement" },
    ],
  },
  { label: "화면/콘텐츠 관리", href: "/admin/contents" },
  { label: "회원 권한 관리", href: "/admin/members" },
];

const hrefs = menus.flatMap((menu) =>
  menu.children ? menu.children.map((child) => child.href) : [menu.href],
);

// 2. 현재 주소에 맞는 메뉴 찾기
function getCurrentHref(pathname: string) {
  return hrefs
    .filter((href) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];
}

const menuStyle =
  "flex w-full items-center justify-between rounded-lg px-3 py-[11px] text-base font-semibold text-gray-60 hover:bg-gray-05";
const subMenuStyle =
  "flex w-full items-center rounded-lg px-8 py-[9px] text-sm text-gray-40 hover:bg-gray-05";
const currentStyle =
  "bg-primary-10 font-semibold text-primary-60 hover:bg-primary-10";

export function AdminSidebar() {
  const currentHref = getCurrentHref(usePathname());
  // 사용자가 직접 펼치거나 접은 메뉴만 저장
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col overflow-y-auto border-r border-gray-10 bg-gray-00 px-4 pt-8 pb-7">
      <div className="mb-11 flex h-7 items-center gap-3 px-3">
        <Image src={cotatoLogo} alt="COTATO" />
        <span className="rounded-sm bg-primary-60 px-2 py-0.5 text-xs font-bold text-gray-00">
          ADMIN
        </span>
      </div>

      <nav className="flex flex-col gap-2">
        {menus.map((menu) => {
          // 하위 메뉴가 없으면 바로 이동하는 링크
          if (!menu.children) {
            const isCurrent = menu.href === currentHref;

            return (
              <Link
                key={menu.label}
                href={menu.href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(menuStyle, isCurrent && currentStyle)}
              >
                {menu.label}
              </Link>
            );
          }

          // 하위 메뉴가 있으면 펼치고 접는 버튼
          const hasCurrent = menu.children.some(
            (child) => child.href === currentHref,
          );
          const isOpen = openMenus[menu.label] ?? hasCurrent;

          const handleToggle = () => {
            setOpenMenus((previous) => ({
              ...previous,
              [menu.label]: !(previous[menu.label] ?? hasCurrent),
            }));
          };

          return (
            <div key={menu.label} className="flex flex-col gap-2">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={handleToggle}
                className={menuStyle}
              >
                {menu.label}
                <Image
                  src={chevDownIcon}
                  alt=""
                  className={cn(!isOpen && "-rotate-90")}
                />
              </button>

              {isOpen &&
                menu.children.map((child) => {
                  const isCurrent = child.href === currentHref;

                  return (
                    <Link
                      key={child.href}
                      href={child.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={cn(subMenuStyle, isCurrent && currentStyle)}
                    >
                      {child.label}
                    </Link>
                  );
                })}
            </div>
          );
        })}
      </nav>

      {/* TODO: 로그아웃 API 연결 */}
      <button
        type="button"
        className="mt-auto flex items-center gap-2 px-3 py-2.5 text-sm text-gray-40"
      >
        <Image src={logoutIcon} alt="" />
        로그아웃
      </button>
    </aside>
  );
}
