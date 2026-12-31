"use client";

import Image from "next/image";
import Link from "next/link";

import chevDownIcon from "@/assets/icon/chevDown.svg";
import { buttonVariants } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Dropdown } from "@/components/ui/dropdown";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { MemoCell } from "./MemoCell";

export const partLabels = {
  pm: "Product Manager",
  design: "Design",
  frontend: "FrontEnd",
  backend: "BackEnd",
};

// 합격 여부 (리스트 표기용, 최종 합격 확정 아님)
export const statusLabels = {
  pending: "확인 전",
  pass: "합격",
  fail: "불합격",
  hold: "보류",
};

export type ApplicationStatus = keyof typeof statusLabels;

// TODO: 지원서 API 명세 나오면 이름·값을 명세에 맞춰 바꾸기
export type Application = {
  id: number;
  part: keyof typeof partLabels;
  additional?: boolean; // 추가 모집 지원자
  name: string;
  school: string;
  email: string;
  memo: string; // 내 메모 (없으면 빈 문자열)
  status: ApplicationStatus;
};

const statusTones = {
  pending: "gray",
  pass: "primary",
  fail: "danger",
  hold: "outline",
} as const;

const statusOptions = (Object.keys(statusLabels) as ApplicationStatus[]).map(
  (value) => ({
    value,
    label: statusLabels[value],
    tone: statusTones[value],
  }),
);

// TODO: 머리글 필터(지원 파트·합격 여부)는 동작 정해지면 연결
const filterIcon = <Image src={chevDownIcon} alt="" className="size-3" />;

type ApplicationTableProps = {
  items: Application[];
  onStatusChange: (id: number, status: ApplicationStatus) => void;
};

export function ApplicationTable({
  items,
  onStatusChange,
}: ApplicationTableProps) {
  return (
    <Table scrollLabel="지원자 목록" className="min-w-[1200px]">
      <TableHeader>
        <TableRow>
          <TableHead icon={filterIcon} className="w-[140px]">
            지원 파트
          </TableHead>
          <TableHead className="w-[110px]">이름</TableHead>
          <TableHead className="w-[170px]">학교</TableHead>
          <TableHead className="w-[230px]">이메일</TableHead>
          <TableHead>내 메모</TableHead>
          <TableHead icon={filterIcon} className="w-[140px]">
            합격 여부
          </TableHead>
          <TableHead className="w-[140px]">지원서</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id} className="h-16">
            <TableCell>
              <span className="flex items-center gap-1 text-sm whitespace-nowrap text-gray-60">
                {partLabels[item.part]}
                {item.additional && (
                  <Chip variant="tint" shape="square">
                    추가 모집
                  </Chip>
                )}
              </span>
            </TableCell>
            <TableCell type="strong">{item.name}</TableCell>
            <TableCell type="text">{item.school}</TableCell>
            <TableCell type="text">{item.email}</TableCell>
            <MemoCell name={item.name} memo={item.memo} />
            <TableCell>
              <Dropdown<ApplicationStatus>
                variant="badge"
                options={statusOptions}
                value={item.status}
                onChange={(value) => onStatusChange(item.id, value)}
                hint="리스트 표기용 · 합격 확정 아님"
                className="w-24"
                menuClassName="w-[180px]"
              />
            </TableCell>
            <TableCell>
              <Link
                href={`/admin/applications/${item.id}`}
                aria-label={`${item.name} 지원서 보기`}
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                지원서 보기
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
