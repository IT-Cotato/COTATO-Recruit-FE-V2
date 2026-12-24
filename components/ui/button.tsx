import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // 모든 버튼 공통 (비활성일 때는 회색)
  "inline-flex shrink-0 items-center justify-center gap-1.5 font-semibold whitespace-nowrap transition-colors select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-60 disabled:pointer-events-none disabled:border-transparent disabled:bg-gray-10 disabled:text-gray-30",
  {
    variants: {
      // 종류: 피그마 레이어 이름(button/primary 등등)과 같음
      variant: {
        primary: "bg-primary-60 text-gray-00 hover:bg-primary-50",
        secondary:
          "border border-gray-20 bg-gray-00 text-gray-60 hover:bg-gray-05",
        ghost: "text-gray-40 hover:bg-gray-05 disabled:bg-transparent",
        tint: "border border-primary-30 bg-primary-10 text-primary-60 hover:bg-primary-20",
        danger: "bg-error-60 text-gray-00 hover:bg-error-60/90",
        dangerLine:
          "border border-error-60 bg-gray-00 text-error-60 hover:bg-error-10",
      },
      // 크기: sm(표 안) / md(기본) / lg(모달)
      // 테두리 있는 버튼은 시안처럼 2px 더 높음 (sm 29→31, md 40→42)
      size: {
        sm: "rounded-md px-3 py-1.5 text-xs",
        md: "rounded-lg px-4 py-2.5 text-sm",
        lg: "h-[54px] rounded-[10px] px-5 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ButtonPrimitive.Props & VariantProps<typeof buttonVariants>;

function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
