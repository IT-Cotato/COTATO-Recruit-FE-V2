"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

import searchIcon from "@/assets/icon/search.svg";
import { AdminHeader } from "@/components/admin/AdminHeader";
import SummaryCard from "@/components/admin/SummaryCard";
import { Button } from "@/components/ui/button";
import { Dropdown } from "@/components/ui/dropdown";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { getSession, subscribeToSession } from "@/lib/auth";

const partTabs = [
  { value: "all", label: "전체" },
  { value: "pm", label: "Product Manager" },
  { value: "design", label: "Design" },
  { value: "frontend", label: "FrontEnd" },
  { value: "backend", label: "BackEnd" },
];

const totalRecruitmentCount = 0;

const statusOptions = [
  { value: "all", label: "전체", count: totalRecruitmentCount },
  { value: "scheduled", label: "모집 예정", count: 0 },
  { value: "open", label: "모집 중", count: 3 },
  { value: "closed", label: "모집 마감", count: 1 },
  { value: "draft", label: "임시저장", count: 1 },
];

const summaryOptions = statusOptions.filter(
  ({ value }) => value !== "scheduled",
);

export default function AdminRecruitmentsPage() {
  const [part, setPart] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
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
          {summaryOptions.map(({ value, label, count }) => (
            <SummaryCard
              key={value}
              label={value === "all" ? "전체 공고" : label}
              count={count}
              highlight={value === "open"}
              className="w-full min-w-0 sm:flex-[1_0_calc(50%-0.5rem)] xl:flex-[1_0_0px]"
            />
          ))}
        </dl>

        {/* filter */}
        <Tabs
          items={partTabs}
          value={part}
          onChange={setPart}
          rowClassName="flex-wrap gap-y-3 [&>[role=tablist]]:max-w-full [&>[role=tablist]]:overflow-x-auto"
          actions={
            <div className="ml-auto flex min-w-0 max-w-full flex-wrap items-center gap-2">
              <Dropdown
                options={statusOptions}
                value={status}
                onChange={setStatus}
                prefix="모집 상태"
                className="w-45 max-w-full"
              />
              <Input
                type="search"
                size="md"
                aria-label="공고 제목 검색"
                placeholder="공고 제목 검색"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-70 max-w-full"
                suffix={<Image src={searchIcon} alt="" className="size-4" />}
              />
            </div>
          }
        />

        {/* table */}
        <div className="flex w-full rounded-xl border border-gray-10 bg-gray-00">
          {totalRecruitmentCount > 0 ? (
            <table className="w-full">
              <thead>{/* 공고 목록 헤더 */}</thead>
              <tbody>{/* 공고 목록 행 */}</tbody>
            </table>
          ) : (
            <div className="flex flex-col w-full h-115 items-center justify-center gap-3 p-6">
              <h1 className="text-xl font-bold text-gray-70">아직 등록된 모집 공고가 없어요</h1>
              <p className="text-sm text-gray-40">15기 모집을 시작하려면 파트별 모집 공고를 등록해 주세요.</p>
              <Button className="h-10 gap-2">
                <Plus aria-hidden className="size-4" />
                모집 공고 등록
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
