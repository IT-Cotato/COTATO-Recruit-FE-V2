import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

// 바깥 상자 (테두리, 높이, 포커스·에러 색)
const inputVariants = cva(
  "flex w-full items-center gap-2 rounded-lg border border-gray-20 bg-gray-00 px-3.5 transition-colors focus-within:border-primary-60 focus-within:ring-[0.5px] focus-within:ring-primary-60",
  {
    variants: {
      // 크기: md(검색·필터) / lg(폼 입력)
      size: {
        md: "h-10",
        lg: "h-11",
      },
      hasError: {
        true: "border-error-60 focus-within:border-error-60 focus-within:ring-error-60",
      },
    },
    defaultVariants: {
      size: "lg",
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
