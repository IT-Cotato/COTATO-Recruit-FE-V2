import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// 아이콘만 있는 버튼 (시안 ADMIN/IconButton)
const iconButtonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center border border-gray-20 bg-gray-00 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-60 disabled:pointer-events-none disabled:opacity-30",
  {
    variants: {
      // md: 42×40, 아이콘 18 (시안 Type=edit) / sm: 24×24, 아이콘 14 (시안 Type=expand)
      size: {
        md: "h-10 w-[42px] rounded-lg [&_img]:size-[18px]",
        sm: "size-6 rounded-md [&_img]:size-3.5",
      },
      // 켜진 상태 (예: 수정 중)
      isActive: {
        true: "border-primary-60 bg-primary-10",
        false: "hover:bg-gray-05",
      },
    },
    defaultVariants: {
      size: "md",
      isActive: false,
    },
  },
);

type IconButtonProps = Omit<ButtonPrimitive.Props, "children"> &
  VariantProps<typeof iconButtonVariants> & {
    "aria-label": string; // 글자가 없어서 화면 읽기용 이름 필수..!
    children: ReactNode; // 아이콘
  };

function IconButton({
  size,
  isActive,
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <ButtonPrimitive
      type={type}
      aria-pressed={isActive ?? undefined}
      className={cn(iconButtonVariants({ size, isActive }), className)}
      {...props}
    />
  );
}

export { IconButton, iconButtonVariants };
