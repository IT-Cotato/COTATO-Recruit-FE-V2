"use client";

import { Plus } from "lucide-react";
import { useSyncExternalStore } from "react";

import { AdminHeader } from "@/components/admin/AdminHeader";
import SummaryCard from "@/components/admin/SummaryCard";
import { Button } from "@/components/ui/button";
import { getSession, subscribeToSession } from "@/lib/auth";

const recruitmentSummary = [
  { label: "전체 공고", count: 5 },
  { label: "모집 중", count: 3, highlight: true },
  { label: "모집 마감", count: 1 },
  { label: "임시저장", count: 1 },
];

export default function AdminRecruitmentsPage() {
  const session = useSyncExternalStore(
    subscribeToSession,
    getSession,
    () => null,
  );
  const member = session?.member;

  return (
    <>
      <AdminHeader
        breadcrumbs={["모집 관리", "모집 공고 관리"]}
        userName={member?.displayName?.trim() || "관리자"}
        userRole={member?.role === "MASTER" ? "마스터" : "운영진"}
      />
      <div className="flex flex-1 flex-col gap-6 px-12 py-10">
        {/* header */}
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex flex-col items-start justify-center gap-[6px]">
            <h1 className="text-xl font-bold text-gray-70">모집 공고 관리</h1>
            <p className="text-sm text-gray-40">
              파트별 모집 공고를 등록하고 모집 일정과 모집 상태를 관리합니다.
              공개된 공고는 리크루트 {`>`} 모집 공고 리스트에 노출돼요.
            </p>
          </div>
          <Button className="h-10 gap-2">
            <Plus aria-hidden className="size-4" />
            모집 공고 등록
          </Button>
        </div>

        {/* summary */}
        <dl className="flex w-full flex-wrap gap-4">
          {recruitmentSummary.map((item) => (
            <SummaryCard
              key={item.label}
              {...item}
              className="w-full min-w-0 sm:flex-[1_0_calc(50%-0.5rem)] xl:flex-[1_0_0px]"
            />
          ))}
        </dl>

        {/* filter */}

        {/* table */}
      </div>
    </>
  );
}
