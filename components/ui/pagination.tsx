"use client";

import { cva } from "class-variance-authority";
import Image from "next/image";

import chevLeftIcon from "@/assets/icon/chevLeft.svg";
import chevRightIcon from "@/assets/icon/chevRight.svg";
import { cn } from "@/lib/utils";

// 쪽 번호·화살표 칸
const paginationItemVariants = cva(
  "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-60 disabled:pointer-events-none disabled:opacity-30",
  {
    variants: {
      // 지금 쪽 여부: true(주황 배경) / false(회색 글자)
      isCurrent: {
        true: "bg-primary-60 text-gray-00",
        false: "text-gray-40 hover:bg-gray-05",
      },
    },
    defaultVariants: {
      isCurrent: false,
    },
  },
);

type PaginationProps = {
  currentPage: number; // 지금 쪽 (1부터 시작)
  totalPages: number; // 전체 쪽 수
  onPageChange: (page: number) => void;
  visiblePageCount?: number; // 한 번에 보여줄 번호 개수
  className?: string;
};

// 지금 쪽이 가운데 오도록 보여줄 번호 목록 만들기 (예: 전체 20쪽, 지금 10쪽 → 8~13)
function getVisiblePages(
  currentPage: number,
  totalPages: number,
  visiblePageCount: number,
) {
  const half = Math.floor(visiblePageCount / 2);
  const end = Math.min(
    totalPages,
    Math.max(currentPage - half, 1) + visiblePageCount - 1,
  );
  const start = Math.max(end - visiblePageCount + 1, 1);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

// 쪽 번호를 1 ~ 전체 쪽 수 안으로 맞추기 (필터·삭제로 전체 쪽 수가 줄었을 때 쓰는 곳에서 사용)
// 예: 6쪽을 보다가 전체가 3쪽으로 줄면 → 3, 전체가 0쪽이면 → 1
function getValidPage(page: number, totalPages: number) {
  if (totalPages < 1) return 1;

  return Math.min(Math.max(page, 1), totalPages);
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  visiblePageCount = 6,
  className,
}: PaginationProps) {
  if (totalPages < 1) return null;

  const pages = getVisiblePages(currentPage, totalPages, visiblePageCount);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  const handlePreviousClick = () => onPageChange(currentPage - 1);
  const handleNextClick = () => onPageChange(currentPage + 1);

  return (
    <nav
      aria-label="페이지 이동"
      className={cn("flex items-center gap-1.5", className)}
    >
      <button
        type="button"
        aria-label="이전 페이지"
        disabled={isFirstPage}
        onClick={handlePreviousClick}
        className={paginationItemVariants()}
      >
        <Image src={chevLeftIcon} alt="" />
      </button>

      {pages.map((page) => {
        const isCurrent = page === currentPage;

        return (
          <button
            key={page}
            type="button"
            aria-current={isCurrent ? "page" : undefined}
            onClick={() => onPageChange(page)}
            className={paginationItemVariants({ isCurrent })}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        aria-label="다음 페이지"
        disabled={isLastPage}
        onClick={handleNextClick}
        className={paginationItemVariants()}
      >
        <Image src={chevRightIcon} alt="" />
      </button>
    </nav>
  );
}

export { getValidPage, Pagination, paginationItemVariants };
