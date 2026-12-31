"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";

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
  className?: string;
};

function Tabs<T extends string>({
  items,
  value,
  onChange,
  className,
}: TabsProps<T>) {
  const handleValueChange = (nextValue: T) => onChange(nextValue);

  return (
    <TabsPrimitive.Root value={value} onValueChange={handleValueChange}>
      <TabsPrimitive.List className={cn("flex", className)}>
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
    </TabsPrimitive.Root>
  );
}

export { type TabItem, Tabs };
