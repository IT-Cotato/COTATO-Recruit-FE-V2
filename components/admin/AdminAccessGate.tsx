"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  type ReactNode,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

import {
  AuthError,
  authClient,
  authenticatedFetch,
  getSession,
  subscribeToSession,
} from "@/lib/auth";

const signedOutCodes = new Set([
  "AUTH-001",
  "AUTH-007",
  "AUTH-008",
  "AUTH-009",
  "AUTH-010",
]);

export function AdminAccessGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeToSession,
    getSession,
    () => null,
  );
  const memberId = session?.member.memberId;
  const [verifiedMemberId, setVerifiedMemberId] = useState<string | null>(null);
  const [failed, setFailed] = useState<{
    pathname: string;
    retry: number;
  } | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    function goToLogin() {
      setVerifiedMemberId(null);
      const next = `${pathname}${window.location.search}${window.location.hash}`;
      router.replace(`/login?${new URLSearchParams({ next })}`);
    }

    function denyAccess() {
      setVerifiedMemberId(null);
      router.replace("/");
    }

    function showCheckError() {
      setVerifiedMemberId(null);
      setFailed({ pathname, retry });
    }

    async function checkAccess() {
      try {
        if (!authClient) {
          goToLogin();
          return;
        }

        const response = await authenticatedFetch("/api/auth/me", {
          cache: "no-store",
        });
        if (!active) return;

        if (response.status === 401) {
          goToLogin();
          return;
        }
        if (response.status === 403) {
          denyAccess();
          return;
        }
        if (!response.ok) {
          showCheckError();
          return;
        }

        const { data: member } = await response.json();
        if (!active) return;

        const current = getSession();
        if (!current) {
          goToLogin();
        } else if (
          member?.status === "ACTIVE" &&
          member.memberId === current.member.memberId &&
          (member.role === "ADMIN" || member.role === "MASTER")
        ) {
          setVerifiedMemberId(member.memberId);
        } else {
          denyAccess();
        }
      } catch (error) {
        if (!active) return;

        if (error instanceof AuthError && signedOutCodes.has(error.code)) {
          goToLogin();
        } else if (
          error instanceof AuthError &&
          ["AUTH-002", "AUTH-004"].includes(error.code)
        ) {
          denyAccess();
        } else {
          showCheckError();
        }
      }
    }

    void checkAccess();
    return () => {
      active = false;
    };
  }, [pathname, retry, router]);

  useEffect(() => {
    if (verifiedMemberId && verifiedMemberId !== memberId) router.replace("/");
  }, [memberId, router, verifiedMemberId]);

  if (verifiedMemberId && verifiedMemberId === memberId) {
    return children;
  }

  if (failed?.pathname === pathname && failed.retry === retry) {
    return (
      <main className="grid min-h-dvh place-content-center gap-4 text-center">
        <p role="alert">관리자 권한을 확인하지 못했습니다.</p>
        <button
          type="button"
          onClick={() => setRetry((value) => value + 1)}
          className="text-primary-60"
        >
          다시 시도
        </button>
      </main>
    );
  }

  return (
    <p role="status" className="p-6 text-gray-50">
      관리자 권한 확인 중
    </p>
  );
}
