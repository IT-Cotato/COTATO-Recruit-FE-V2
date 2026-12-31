"use client";

import { Select } from "@base-ui/react/select";
import { cva, type VariantProps } from "class-variance-authority";
import type { CSSProperties } from "react";

import checkIcon from "@/assets/icon/check.svg";
import chevDownIcon from "@/assets/icon/chevDown.svg";
import { cn } from "@/lib/utils";

// SVG 모양대로 글자 색(currentColor)을 칠해서, 칸 색에 따라 아이콘 색도 바뀌게 함
function getMaskStyle(src: string): CSSProperties {
  return { maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` };
}

const iconClassName =
  "block shrink-0 bg-current mask-contain mask-center mask-no-repeat";

// 누르는 칸 (펼쳐지면 테두리 1.5px 주황)
const dropdownVariants = cva(
  "group inline-flex shrink-0 cursor-pointer items-center justify-between gap-2 border whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-60 data-popup-open:border-primary-60 data-popup-open:ring-[0.5px] data-popup-open:ring-primary-60",
  {
    variants: {
      // field: 필터 (권한: 전체) / badge: 표 안 상태 선택 (합격, 운영진)
      variant: {
        field:
          "h-10 rounded-lg border-gray-20 bg-gray-00 px-3.5 text-sm text-gray-60",
        badge: "h-8 rounded-md px-3 text-xs font-semibold",
      },
      // badge 색 (선택한 항목의 tone으로 바뀜)
      tone: {
        primary: "border-transparent bg-primary-60 text-gray-00", // 합격
        danger: "border-transparent bg-error-10 text-error-60", // 불합격
        outline: "border-gray-20 bg-gray-00 text-gray-50", // 보류
        gray: "border-transparent bg-gray-10 text-gray-50", // 확인 전, 일반
        tint: "border-primary-30 bg-primary-10 text-primary-60", // 운영진
      },
    },
    defaultVariants: {
      variant: "field",
    },
  },
);

type DropdownTone = NonNullable<VariantProps<typeof dropdownVariants>["tone"]>;

type DropdownOption<T extends string = string> = {
  value: T;
  label: string;
  triggerLabel?: string;
  count?: number; // 오른쪽 숫자 (예: 모집 중 3)
  description?: string; // 아래 설명 (예: 어드민 페이지 접근)
  tone?: DropdownTone; // badge에서 이 항목을 고르면 바뀌는 칸 색
};

type DropdownProps<T extends string> = {
  options: DropdownOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  variant?: "field" | "badge";
  prefix?: string; // 앞에 붙는 글자 (예: "권한" → "권한: 전체")
  placeholder?: string;
  hint?: string; // 목록 맨 아래 안내 문구
  className?: string; // 누르는 칸 (너비 등)
  menuClassName?: string; // 펼쳐지는 목록 (너비 등)
};

function Dropdown<T extends string>({
  options,
  value,
  onChange,
  variant = "field",
  prefix,
  placeholder = "선택",
  hint,
  className,
  menuClassName,
}: DropdownProps<T>) {
  const selectedOption = options.find((option) => option.value === value);
  const tone =
    variant === "badge" ? (selectedOption?.tone ?? "gray") : undefined;
  const label =
    selectedOption?.triggerLabel ?? selectedOption?.label ?? placeholder;

  const handleValueChange = (nextValue: T | null) => {
    if (nextValue !== null) onChange(nextValue);
  };

  return (
    <Select.Root value={value} onValueChange={handleValueChange}>
      <Select.Trigger
        className={cn(dropdownVariants({ variant, tone }), className)}
      >
        <Select.Value className="min-w-0 truncate">
          {prefix ? `${prefix}: ${label}` : label}
        </Select.Value>
        <Select.Icon className="flex">
          <span
            className={cn(
              iconClassName,
              "transition-transform group-data-popup-open:rotate-180",
              variant === "field" ? "size-4 text-gray-40" : "size-3.5",
            )}
            style={getMaskStyle(chevDownIcon.src)}
          />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner
          sideOffset={6}
          align={variant === "badge" ? "end" : "start"}
          alignItemWithTrigger={false}
          className="z-50 outline-none"
        >
          <Select.Popup
            className={cn(
              "flex min-w-(--anchor-width) flex-col gap-0.5 rounded-[10px] border border-gray-10 bg-gray-00 p-1.5 shadow-[0_8px_24px_0_#0000001a] outline-none max-h-(--available-height) overflow-y-auto",
              menuClassName,
            )}
          >
            {options.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className="group flex min-h-10 cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-sm text-gray-60 outline-none select-none data-selected:bg-primary-10 not-data-selected:data-highlighted:bg-gray-05"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <Select.ItemText className="group-data-selected:font-semibold group-data-selected:text-primary-60">
                      {option.label}
                    </Select.ItemText>
                    {option.count !== undefined && (
                      <span className="text-xs text-gray-30 group-data-selected:text-primary-60">
                        {option.count}
                      </span>
                    )}
                  </div>
                  {option.description && (
                    <span className="text-xs text-gray-40">
                      {option.description}
                    </span>
                  )}
                </div>
                <Select.ItemIndicator className="flex">
                  <span
                    className={cn(iconClassName, "size-4 text-primary-60")}
                    style={getMaskStyle(checkIcon.src)}
                  />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
            {hint && <p className="px-3 py-2 text-xs text-gray-40">{hint}</p>}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

export { Dropdown, dropdownVariants, type DropdownOption };
