"use client";

import { type ChangeEvent, useState } from "react";

import { MemberCountCard } from "@/components/admin/members/MemberCountCard";
import { MemberTable } from "@/components/admin/members/MemberTable";
import { RoleChangeModal } from "@/components/admin/members/RoleChangeModal";
import { RoleGuideCard } from "@/components/admin/members/RoleGuideCard";
import type { EditableRole, Member, PendingChange } from "@/types/member";

type RoleFilter = "ALL" | EditableRole;

const PAGE_SIZE = 7;

interface MemberManagementProps {
  initialMembers: Member[];
  currentMemberId: number;
}

export const MemberManagement = ({
  initialMembers,
  currentMemberId,
}: MemberManagementProps) => {
  const [members, setMembers] = useState(initialMembers);
  const [generationFilter, setGenerationFilter] = useState("ALL");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("ALL");
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [pendingChange, setPendingChange] = useState<PendingChange | null>(
    null,
  );

  // 1. 회원 수 (마스터는 운영진에 포함)
  const generalCount = members.filter(
    (member) => member.role === "MEMBER",
  ).length;
  const adminCount = members.length - generalCount;

  // 2. 필터와 검색
  const generations = [
    ...new Set(members.map((member) => member.generation)),
  ].sort((first, second) => second - first);
  const keyword = searchText.trim().toLowerCase();
  const filteredMembers = members.filter((member) => {
    const filterRole = member.role === "MEMBER" ? "MEMBER" : "ADMIN";
    const isGenerationMatched =
      generationFilter === "ALL" ||
      member.generation === Number(generationFilter);
    const isRoleMatched = roleFilter === "ALL" || roleFilter === filterRole;
    const isKeywordMatched =
      member.name.toLowerCase().includes(keyword) ||
      member.email.toLowerCase().includes(keyword);

    return isGenerationMatched && isRoleMatched && isKeywordMatched;
  });

  // 3. 페이지 나누기 (목록이 줄어들면 마지막 페이지로 맞춤)
  const pageCount = Math.max(1, Math.ceil(filteredMembers.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visibleMembers = filteredMembers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleGenerationFilterChange = (
    event: ChangeEvent<HTMLSelectElement>,
  ) => {
    setGenerationFilter(event.target.value);
    setPage(1);
  };

  const handleRoleFilterChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setRoleFilter(event.target.value as RoleFilter);
    setPage(1);
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
    setPage(1);
  };

  const handleRoleSelect = (member: Member, nextRole: EditableRole) => {
    setPendingChange({ member, nextRole });
  };

  const handleCancel = () => {
    setPendingChange(null);
  };

  const handleConfirm = () => {
    if (!pendingChange) return;

    // TODO: 권한 변경 API 연결
    setMembers((previous) =>
      previous.map((member) =>
        member.id === pendingChange.member.id
          ? { ...member, role: pendingChange.nextRole }
          : member,
      ),
    );
    setPendingChange(null);
  };

  return (
    <div className="flex flex-col gap-6 px-12 py-10">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-xl font-bold text-gray-70">회원 권한 관리</h1>
        <p className="text-sm text-gray-40">
          회원 리스트에서 운영진 권한을 부여하거나 해제해요. 지원자는 가입 시
          일반 회원 권한을 받아요.
        </p>
      </div>

      <div className="grid grid-cols-[minmax(22rem,1fr)_repeat(3,minmax(0,16.25rem))] gap-4">
        <RoleGuideCard />
        <MemberCountCard label="전체 회원" count={members.length} />
        <MemberCountCard label="운영진" count={adminCount} isHighlighted />
        <MemberCountCard label="일반 회원" count={generalCount} />
      </div>

      {/* TODO: 공통 드롭다운, 인풋 컴포넌트로 교체 */}
      <div className="flex gap-2">
        <select
          aria-label="기수 필터"
          value={generationFilter}
          onChange={handleGenerationFilterChange}
        >
          <option value="ALL">기수: 전체</option>
          {generations.map((generation) => (
            <option key={generation} value={generation}>
              기수: {generation}기
            </option>
          ))}
        </select>
        <select
          aria-label="권한 필터"
          value={roleFilter}
          onChange={handleRoleFilterChange}
        >
          <option value="ALL">권한: 전체</option>
          <option value="ADMIN">권한: 운영진</option>
          <option value="MEMBER">권한: 일반</option>
        </select>
        <input
          type="search"
          aria-label="이름, 이메일 검색"
          placeholder="이름, 이메일 검색"
          value={searchText}
          onChange={handleSearchChange}
        />
      </div>

      <MemberTable
        members={visibleMembers}
        currentMemberId={currentMemberId}
        selectedMemberId={pendingChange?.member.id}
        onRoleSelect={handleRoleSelect}
      />

      {/* TODO: 공통 페이지네이션 컴포넌트로 교체 */}
      <nav aria-label="페이지 이동" className="flex justify-center gap-4">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => setPage(currentPage - 1)}
        >
          이전
        </button>
        <span>
          {currentPage} / {pageCount}
        </span>
        <button
          type="button"
          disabled={currentPage === pageCount}
          onClick={() => setPage(currentPage + 1)}
        >
          다음
        </button>
      </nav>

      {pendingChange && (
        <RoleChangeModal
          pendingChange={pendingChange}
          onCancel={handleCancel}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
};
