import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const chipVariants = cva(
  // 모든 칩 공통
  "inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap",
  {
    variants: {
      // 종류: 색
      variant: {
        primary: "bg-primary-60 text-gray-00", // 진행 중, 탭 숫자(선택됨)
        soft: "bg-primary-10 text-primary-60", // 게시됨
        tint: "border border-primary-30 bg-primary-10 text-primary-60", // 운영진, 추가 모집
        gray: "bg-gray-10 text-gray-50", // 심사 전, 일반, 탭 숫자
        outline: "border border-gray-20 bg-gray-00 text-gray-40", // 임시저장
        dark: "bg-gray-60 text-gray-00", // 필수, 공통
      },
      // 크기: md(기본) / sm(탭 옆 숫자)
      size: {
        md: "px-2.5 py-1",
        sm: "px-2 py-px",
      },
      // 모양: round(동그란 기본) / square(추가 모집 태그)
      shape: {
        round: "rounded-full",
        square: "rounded-sm",
      },
    },
    // 조합별 스타일: 네모 칩(추가 모집)은 여백이 더 좁음
    compoundVariants: [
      {
        shape: "square",
        size: "md",
        className: "px-1.5 py-0.5",
      },
    ],
    defaultVariants: {
      variant: "gray",
      size: "md",
      shape: "round",
    },
  },
);

type ChipProps = ComponentProps<"span"> & VariantProps<typeof chipVariants>;

function Chip({ className, variant, size, shape, ...props }: ChipProps) {
  return (
    <span
      className={cn(chipVariants({ variant, size, shape }), className)}
      {...props}
    />
  );
}

export { Chip, chipVariants };
