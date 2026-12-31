"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

import searchIcon from "@/assets/icon/search.svg";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Input } from "@/components/ui/input";
import { getValidPage, Pagination } from "@/components/ui/pagination";
import { Tabs } from "@/components/ui/tabs";
import { Title } from "@/components/ui/title";
import { getSession, subscribeToSession } from "@/lib/auth";

import {
  type Application,
  type ApplicationStatus,
  ApplicationTable,
  partLabels,
} from "./ApplicationTable";

const PAGE_SIZE = 7; // 시안 기준 한 쪽에 7명

// TODO: 지원서 목록 API 연결하면 지우기 (시안에 있는 지원자 7명 + 페이지 확인용 지원자)
const exampleApplications: Application[] = [
  {
    id: 1,
    part: "backend",
    name: "김코테",
    school: "숙명여자대학교",
    email: "kimcotato@gmail.com",
    memo: "Spring 프로젝트 경험 많음, 면접 시 협업 경험 질문하기 / Q2 답변 구체적이고 문서화 습관 좋음 / 포트폴리오 4p 배포 링크가 열리지 않아 면접 전에 다시 확인 필요",
    status: "pending",
  },
  {
    id: 2,
    part: "frontend",
    name: "이하늘",
    school: "홍익대학교",
    email: "sky.lee@naver.com",
    memo: "React 포트폴리오 완성도 높음",
    status: "pass",
  },
  {
    id: 3,
    part: "design",
    name: "박서연",
    school: "이화여자대학교",
    email: "seoyeon.p@gmail.com",
    memo: "",
    status: "pending",
  },
  {
    id: 4,
    part: "pm",
    name: "최민준",
    school: "서강대학교",
    email: "minjun.c@gmail.com",
    memo: "지원 동기 구체성 부족",
    status: "fail",
  },
  {
    id: 5,
    part: "backend",
    name: "정유진",
    school: "건국대학교",
    email: "yujin.j@kakao.com",
    memo: "정기세션 참여 가능 여부 재확인 필요 — 금요일 저녁 아르바이트 일정과 겹친다고 적음, 면접에서 조율 가능한지 질문하기",
    status: "hold",
  },
  {
    id: 6,
    part: "frontend",
    additional: true,
    name: "한지민",
    school: "숙명여자대학교",
    email: "jimin.h@gmail.com",
    memo: "",
    status: "pending",
  },
  {
    id: 7,
    part: "pm",
    name: "오세훈",
    school: "중앙대학교",
    email: "sehoon.o@naver.com",
    memo: "PM 경험 있음, 면접 추천",
    status: "pass",
  },
  ...Array.from({ length: 35 }, (_, index): Application => {
    const parts = Object.keys(partLabels) as Application["part"][];

    return {
      id: 8 + index,
      part: parts[index % parts.length],
      name: `지원자${index + 1}`,
      school: "코테대학교",
      email: `applicant${index + 1}@gmail.com`,
      memo: "",
      status: "pending",
    };
  }),
];

type PartTab = "all" | Application["part"];

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState(exampleApplications);
  const [part, setPart] = useState<PartTab>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const session = useSyncExternalStore(
    subscribeToSession,
    getSession,
    () => null,
  );
  const member = session?.member;

  const partTabs = [
    { value: "all" as const, label: "전체", count: applications.length },
    ...(Object.keys(partLabels) as Application["part"][]).map((value) => ({
      value,
      label: partLabels[value],
      count: applications.filter((item) => item.part === value).length,
    })),
  ];

  const keyword = search.trim();
  const visibleApplications = applications.filter(
    (item) =>
      (part === "all" || item.part === part) &&
      (item.name.includes(keyword) || item.school.includes(keyword)),
  );
  const totalPages = Math.ceil(visibleApplications.length / PAGE_SIZE);
  const currentPage = getValidPage(page, totalPages);
  const pagedApplications = visibleApplications.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // 탭·검색어가 바뀌면 1쪽으로
  function handlePartChange(next: PartTab) {
    setPart(next);
    setPage(1);
  }

  function handleSearchChange(next: string) {
    setSearch(next);
    setPage(1);
  }

  // TODO: API 나오면 합격 여부 저장 요청 보내기 (지금은 화면에서만 바뀜)
  function handleStatusChange(id: number, next: ApplicationStatus) {
    setApplications((items) =>
      items.map((item) => (item.id === id ? { ...item, status: next } : item)),
    );
  }

  return (
    <>
      <AdminHeader
        breadcrumbs={["지원서 열람", "지원자 리스트"]}
        userName={member?.displayName?.trim() || "관리자"}
        userRole={member?.role === "MASTER" ? "마스터" : "운영진"}
      />
      <div className="flex flex-1 flex-col gap-6 px-12 py-10">
        <Title
          title="지원서 열람"
          description="파트별 지원자를 확인하고 지원서를 열람해요. 리스트의 합격 여부는 운영진 검토용 표기예요."
        />

        <Tabs
          items={partTabs}
          value={part}
          onChange={handlePartChange}
          className="gap-6"
          actions={
            <Input
              size="md"
              aria-label="이름 혹은 학교로 검색"
              placeholder="이름 혹은 학교로 검색"
              value={search}
              onChange={(event) => handleSearchChange(event.target.value)}
              className="w-80"
              suffix={<Image src={searchIcon} alt="" className="size-4" />}
            />
          }
          renderPanel={() => (
            <div className="flex flex-col gap-6">
              {pagedApplications.length > 0 ? (
                <ApplicationTable
                  items={pagedApplications}
                  onStatusChange={handleStatusChange}
                />
              ) : (
                <div className="flex h-115 w-full items-center justify-center rounded-xl border border-gray-10 bg-gray-00 p-6">
                  <h2 className="text-xl font-bold text-gray-70">
                    조건에 맞는 지원자가 없어요
                  </h2>
                </div>
              )}

              <div className="flex items-center justify-between gap-6">
                <p className="text-xs text-gray-40">
                  ※ 리스트의 합격 여부는 운영진 검토용 표기이며, 최종 합격
                  확정이 아닙니다. (확정은 ‘합격자 관리’에서 진행)
                </p>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setPage}
                />
              </div>
            </div>
          )}
        />
      </div>
    </>
  );
}
