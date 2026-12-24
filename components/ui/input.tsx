import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

// 바깥 상자 (테두리, 높이, 포커스·에러 색)
// 색상은 hasError에서 상태별로 관리
const inputVariants = cva(
  "flex w-full items-center gap-2 rounded-lg border bg-gray-00 px-3.5 transition-colors focus-within:ring-[0.5px]",
  {
    variants: {
      // 크기: md(검색·필터) / lg(폼 입력)
      size: {
        md: "h-10",
        lg: "h-11",
      },
      // 에러 여부: false(기본 회색, 입력 중 주황) / true(빨강)
      hasError: {
        false:
          "border-gray-20 focus-within:border-primary-60 focus-within:ring-primary-60",
        true: "border-error-60 focus-within:border-error-60 focus-within:ring-error-60",
      },
    },
    defaultVariants: {
      size: "lg",
      hasError: false,
    },
  },
);

type InputProps = Omit<ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants> & {
    suffix?: ReactNode; // 오른쪽에 붙는 내용 (검색 아이콘, 글자 수 등)
  };

function Input({ className, size, hasError, suffix, ...props }: InputProps) {
  return (
    <div className={cn(inputVariants({ size, hasError }), className)}>
      <input
        aria-invalid={hasError || undefined}
        className="min-w-0 flex-1 bg-transparent text-sm text-gray-70 outline-none placeholder:text-gray-30"
        {...props}
      />
      {suffix && <span className="flex shrink-0 items-center">{suffix}</span>}
    </div>
  );
}

export { Input, inputVariants };
