"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, useSyncExternalStore } from "react";

import cotatoLogo from "@/assets/logo/cotato.svg";
import logo from "@/assets/logo/logo.svg";
import {
  AuthError,
  getSession,
  refreshSession,
  signOut,
  subscribeToSession,
} from "@/lib/auth";

const menuClassName = "text-lg font-semibold text-gray-70";

function LoginLink() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const params = new URLSearchParams();

  if (pathname !== "/login") {
    params.set("next", search ? `${pathname}?${search}` : pathname);
    if (pathname === "/apply" || pathname.startsWith("/apply/")) {
      params.set("from", "apply");
    }
  }

  const query = params.toString();
  return (
    <Link href={query ? `/login?${query}` : "/login"} className={menuClassName}>
      로그인
    </Link>
  );
}

export function SiteHeader({ checkSession }: { checkSession: boolean }) {
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeToSession,
    getSession,
    () => null,
  );
  const [checking, setChecking] = useState(checkSession);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const member = session?.member;

  useEffect(() => {
    if (!checkSession) return;
    let active = true;
    refreshSession()
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof AuthError) {
          if (
            [
              "AUTH-001",
              "AUTH-007",
              "AUTH-008",
              "AUTH-009",
              "AUTH-010",
            ].includes(error.code)
          )
            return;
          if (error.code === "AUTH-004") {
            setError("이용이 제한된 계정입니다.");
            return;
          }
        }
        setError("로그인 상태를 확인하지 못했습니다.");
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [checkSession]);

  async function handleSignOut() {
    setError("");
    setSigningOut(true);
    try {
      await signOut();
      const { pathname } = window.location;
      if (pathname === "/mypage" || pathname.startsWith("/mypage/")) {
        router.replace("/");
      }
    } catch {
      setError("로그아웃하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setSigningOut(false);
    }
  }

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
        {member && (
          <Link href="/mypage" className={menuClassName}>
            마이페이지
          </Link>
        )}
        {(member?.role === "ADMIN" || member?.role === "MASTER") && (
          <Link href="/admin/applications" className={menuClassName}>
            ADMIN
          </Link>
        )}
        {member && (
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className={menuClassName}
          >
            로그아웃
          </button>
        )}
        {!member && !checking && (
          <Suspense
            fallback={
              <Link href="/login" className={menuClassName}>
                로그인
              </Link>
            }
          >
            <LoginLink />
          </Suspense>
        )}
        {error && (
          <p role="status" className="text-sm text-error-60">
            {error}
          </p>
        )}
      </nav>
    </header>
  );
}
