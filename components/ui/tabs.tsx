"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import type { ReactNode } from "react";

import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

type TabItem<T extends string = string> = {
  value: T;
  label: string;
  count?: number; // 오른쪽 숫자 (예: 전체 42)
};

type TabsProps<T extends string> = {
  items: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  renderPanel?: (value: T) => ReactNode; // 탭별 본문 (탭과 본문을 스크린리더에 연결)
  actions?: ReactNode; // 탭 줄 오른쪽에 붙는 것 (예: 검색바)
  rowClassName?: string;
  className?: string; // 전체 묶음 (탭 줄과 본문 사이 간격 등)
};

function Tabs<T extends string>({
  items,
  value,
  onChange,
  renderPanel,
  actions,
  rowClassName,
  className,
}: TabsProps<T>) {
  const handleValueChange = (nextValue: T) => onChange(nextValue);

  return (
    <TabsPrimitive.Root
      value={value}
      onValueChange={handleValueChange}
      className={cn("flex flex-col", className)}
    >
      <div
        className={cn("flex items-center justify-between gap-6", rowClassName)}
      >
        <TabsPrimitive.List className="flex">
          {items.map((item) => (
            <TabsPrimitive.Tab
              key={item.value}
              value={item.value}
              className="group flex cursor-pointer items-center gap-1.5 border-b-2 border-transparent px-4 py-3 text-base whitespace-nowrap text-gray-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-60 data-active:border-primary-60 data-active:font-semibold data-active:text-gray-70"
            >
              {item.label}
              {item.count !== undefined && (
                <Chip
                  size="sm"
                  className="group-data-active:bg-primary-60 group-data-active:text-gray-00"
                >
                  {item.count}
                </Chip>
              )}
            </TabsPrimitive.Tab>
          ))}
        </TabsPrimitive.List>
        {actions}
      </div>

      {renderPanel &&
        items.map((item) => (
          <TabsPrimitive.Panel
            key={item.value}
            value={item.value}
            className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-60"
          >
            {renderPanel(item.value)}
          </TabsPrimitive.Panel>
        ))}
    </TabsPrimitive.Root>
  );
}

export { type TabItem, Tabs };
