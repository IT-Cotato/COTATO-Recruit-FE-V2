import { Button } from "@/components/ui/button";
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

export const partLabels = {
  pm: "Product Manager",
  design: "Design",
  frontend: "FrontEnd",
  backend: "BackEnd",
};

export const statusLabels = {
  scheduled: "모집 예정",
  open: "모집 중",
  closed: "모집 마감",
  draft: "임시저장",
};

type PublishedStatus = "open" | "closed";

export type Recruitment = {
  id: number;
  part: keyof typeof partLabels;
  title: string;
  publication: string;
  deadline: string;
  status: keyof typeof statusLabels;
  daysRemaining?: number;
  applicants: number | null;
  updated: string;
  additional?: boolean;
};

type RecruitmentTableProps = {
  items: Recruitment[];
  onStatusChange: (id: number, status: PublishedStatus) => void;
};

export function RecruitmentTable({
  items,
  onStatusChange,
}: RecruitmentTableProps) {
  return (
    <Table scrollLabel="모집 공고 목록" className="w-full">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[140px]">파트</TableHead>
          <TableHead>공고 제목</TableHead>
          <TableHead className="w-[180px]">서류 접수 마감</TableHead>
          <TableHead className="w-[150px]">모집 상태</TableHead>
          <TableHead className="w-[80px]">지원자</TableHead>
          <TableHead className="w-[150px]">최종 수정</TableHead>
          <TableHead className="w-[150px]">관리</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id} className="h-18">
            <TableCell type="strong">{partLabels[item.part]}</TableCell>
            <TableCell>
              <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-gray-70">
                <span className="truncate">{item.title}</span>
                {item.additional && (
                  <Chip variant="tint" shape="square">
                    추가 모집
                  </Chip>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs text-gray-40">
                {item.publication}
              </p>
            </TableCell>
            <TableCell type="text">{item.deadline}</TableCell>
            <TableCell>
              {item.status === "open" || item.status === "closed" ? (
                <Dropdown<PublishedStatus>
                  variant="badge"
                  className="h-6 rounded-full"
                  menuClassName="w-66"
                  value={item.status}
                  options={[
                    {
                      value: "open",
                      label: statusLabels.open,
                      triggerLabel:
                        item.daysRemaining === undefined
                          ? undefined
                          : `모집 중 · D-${item.daysRemaining}`,
                      description: `${item.deadline}까지 유지`,
                      tone: "tint",
                    },
                    {
                      value: "closed",
                      label: statusLabels.closed,
                      description: "지금 바로 지원을 마감해요",
                      tone: "gray",
                    },
                  ]}
                  onChange={(value) => onStatusChange(item.id, value)}
                />
              ) : (
                <Chip variant="outline">{statusLabels[item.status]}</Chip>
              )}
            </TableCell>
            <TableCell type={item.applicants === null ? "muted" : "accent"}>
              {item.applicants === null ? "-" : `${item.applicants}명`}
            </TableCell>
            <TableCell type="text">{item.updated}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm" aria-disabled>
                  수정
                </Button>
                <Button variant="dangerLine" size="sm" aria-disabled>
                  삭제
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
