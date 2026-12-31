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

import {
  partLabels,
  type Recruitment,
  RecruitmentTable,
  statusLabels,
} from "./RecruitmentTable";

const partTabs = [
  { value: "all", label: "전체" },
  ...Object.entries(partLabels).map(([value, label]) => ({ value, label })),
];

const exampleRecruitments: Recruitment[] = [
  {
    id: 1,
    part: "pm",
    title: "코테이토 15기 Product Manager 파트 모집",
    publication: "공개 · 등록 11.24 김도윤",
    deadline: "2026.12.20 (일) 23:59",
    status: "open",
    daysRemaining: 20,
    applicants: 24,
    updated: "11.28 14:20 · 김도윤",
  },
  {
    id: 2,
    part: "design",
    title: "코테이토 15기 Design 파트 모집",
    publication: "공개 · 등록 11.24 박지호",
    deadline: "2026.12.20 (일) 23:59",
    status: "open",
    daysRemaining: 20,
    applicants: 12,
    updated: "11.26 10:05 · 박지호",
  },
  {
    id: 3,
    part: "frontend",
    title: "코테이토 15기 FrontEnd 파트 모집",
    publication: "공개 · 등록 11.20 김도윤",
    deadline: "2026.12.13 (일) 23:59",
    status: "closed",
    applicants: 18,
    updated: "11.29 18:00 · 최하린",
  },
  {
    id: 4,
    part: "frontend",
    title: "코테이토 15기 FrontEnd 파트 추가 모집",
    publication: "공개 · 등록 11.30 최하린",
    deadline: "2026.12.27 (일) 23:59",
    status: "open",
    daysRemaining: 27,
    applicants: 3,
    updated: "11.30 15:40 · 최하린",
    additional: true,
  },
  {
    id: 5,
    part: "backend",
    title: "코테이토 15기 BackEnd 파트 모집",
    publication: "비공개 · 임시저장",
    deadline: "2026.12.27 (일) 23:59",
    status: "draft",
    applicants: null,
    updated: "11.30 09:12 · 김도윤",
  },
];

export default function AdminRecruitmentsPage() {
  const [recruitments, setRecruitments] = useState(exampleRecruitments);
  const [part, setPart] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const session = useSyncExternalStore(
    subscribeToSession,
    getSession,
    () => null,
  );
  const member = session?.member;

  const statusOptions = [
    { value: "all", label: "전체", count: recruitments.length },
    ...Object.entries(statusLabels).map(([value, label]) => ({
      value,
      label,
      count: recruitments.filter((item) => item.status === value).length,
    })),
  ];
  const summaryOptions = statusOptions.filter(
    ({ value }) => value !== "scheduled",
  );
  const keyword = search.trim().toLowerCase();
  const visibleRecruitments = recruitments.filter(
    (item) =>
      (part === "all" || item.part === part) &&
      (status === "all" || item.status === status) &&
      item.title.toLowerCase().includes(keyword),
  );

  function handleStatusChange(id: number, next: "open" | "closed") {
    setRecruitments((items) =>
      items.map((item) => (item.id === id ? { ...item, status: next } : item)),
    );
  }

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
        {visibleRecruitments.length > 0 ? (
          <RecruitmentTable
            items={visibleRecruitments}
            onStatusChange={handleStatusChange}
          />
        ) : (
          <div className="flex h-115 w-full flex-col items-center justify-center gap-3 rounded-xl border border-gray-10 bg-gray-00 p-6">
            {recruitments.length === 0 ? (
              <>
                <h2 className="text-xl font-bold text-gray-70">
                  아직 등록된 모집 공고가 없어요
                </h2>
                <p className="text-sm text-gray-40">
                  15기 모집을 시작하려면 파트별 모집 공고를 등록해 주세요.
                </p>
                <Button className="h-10 gap-2">
                  <Plus aria-hidden className="size-4" />
                  모집 공고 등록
                </Button>
              </>
            ) : (
              <h2 className="text-xl font-bold text-gray-70">
                조건에 맞는 모집 공고가 없어요
              </h2>
            )}
          </div>
        )}
      </div>
    </>
  );
}
