import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type TableProps = ComponentProps<"table"> & {
  scrollLabel?: string; // 가로 스크롤이 필요한 표의 이름 (넘기면 키보드로 스크롤 영역에 들어갈 수 있음)
};

// 표 바깥 틀 (테두리, 모서리 12)
// 칸 너비는 쓰는 곳에서 TableHead의 className(w-[140px] 등)으로 정해요
function Table({ scrollLabel, className, children, ...props }: TableProps) {
  return (
    <div
      role={scrollLabel ? "region" : undefined}
      aria-label={scrollLabel}
      tabIndex={scrollLabel ? 0 : undefined}
      className="[contain:inline-size] overflow-x-auto rounded-xl border border-gray-10 bg-gray-00 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-60"
    >
      <table className={cn("w-full table-fixed", className)} {...props}>
        {children}
      </table>
    </div>
  );
}

// 머리줄 묶음 (회색 배경)
function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead className={cn("bg-gray-05", className)} {...props} />;
}

// 본문 묶음 (마지막 줄은 아래 구분선 없음)
function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return (
    <tbody
      className={cn("[&_tr:last-child]:border-b-0", className)}
      {...props}
    />
  );
}

// 줄 하나 (아래 구분선). 줄 높이는 화면마다 달라서 className으로 정해요 (예: h-16)
function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return <tr className={cn("border-b border-gray-10", className)} {...props} />;
}

type TableHeadProps = ComponentProps<"th"> & {
  icon?: ReactNode; // 머리글 옆 필터·정렬 아이콘
};

// 머리칸 (시안 ADMIN/TableHead)
function TableHead({ icon, className, children, ...props }: TableHeadProps) {
  return (
    <th
      scope="col"
      className={cn(
        "h-[46px] overflow-hidden px-4 text-left text-xs font-semibold whitespace-nowrap text-gray-40",
        className,
      )}
      {...props}
    >
      <span className="flex items-center gap-1">
        {children}
        {icon}
      </span>
    </th>
  );
}

// 본문칸 글자 종류 (시안 ADMIN/TableCell)
// 버튼·드롭다운처럼 컴포넌트를 넣는 칸은 type 없이 써욘
const tableCellVariants = cva("px-4", {
  variants: {
    type: {
      text: "truncate text-sm text-gray-60", // 기본 글자
      strong: "truncate text-sm font-semibold text-gray-70", // 이름
      accent: "truncate text-sm font-semibold text-primary-60", // 강조
      muted: "truncate text-sm text-gray-30", // 비어 있음 (-)
      title: "text-sm font-semibold text-gray-70", // 제목 + 보조 설명
    },
  },
});

type TableCellProps = ComponentProps<"td"> &
  VariantProps<typeof tableCellVariants> & {
    subText?: string; // type="title"일 때 아래 작은 설명
  };

function TableCell({
  type,
  subText,
  className,
  children,
  ...props
}: TableCellProps) {
  return (
    <td className={cn(tableCellVariants({ type }), className)} {...props}>
      {type === "title" ? (
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate">{children}</span>
          {subText && (
            <span className="truncate text-xs font-normal text-gray-40">
              {subText}
            </span>
          )}
        </div>
      ) : (
        children
      )}
    </td>
  );
}

export {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  tableCellVariants,
};
