"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

import chevDownIcon from "@/assets/icon/chevDown.svg";
import { IconButton } from "@/components/ui/icon-button";
import { TableCell } from "@/components/ui/table";

type MemoCellProps = {
  name: string;
  memo: string;
};

// 내 메모 칸 (시안 기준 최대 552px): 한 줄을 넘으면 '…' + 펼치기 버튼, 펼치면 전체 + [접기]
export function MemoCell({ name, memo }: MemoCellProps) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  // 글자가 칸보다 긴지 확인 (창 크기가 바뀔 때도 다시 확인)
  useLayoutEffect(() => {
    const text = textRef.current;
    if (!text || isOpen) return;

    const checkOverflow = () =>
      setIsOverflowing(text.scrollWidth > text.clientWidth);
    checkOverflow();

    const observer = new ResizeObserver(checkOverflow);
    observer.observe(text);
    return () => observer.disconnect();
  }, [memo, isOpen]);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  if (!memo) {
    return <TableCell type="muted">-</TableCell>;
  }

  if (isOpen) {
    return (
      <TableCell className="py-4">
        <div className="flex max-w-[552px] flex-col items-start gap-2">
          <p className="text-sm leading-[1.6] break-words whitespace-pre-wrap text-gray-60">
            {memo}
          </p>
          <button
            type="button"
            aria-label={`${name} 메모 접기`}
            aria-expanded
            onClick={handleClose}
            className="flex cursor-pointer items-center gap-1 rounded-md border border-gray-20 bg-gray-00 px-2 py-1 text-xs font-semibold text-gray-50 hover:bg-gray-05 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-60"
          >
            접기
            <Image src={chevDownIcon} alt="" className="size-3 rotate-180" />
          </button>
        </div>
      </TableCell>
    );
  }

  return (
    <TableCell>
      <div className="flex max-w-[552px] items-center gap-2">
        <p ref={textRef} className="min-w-0 truncate text-sm text-gray-60">
          {memo}
        </p>
        {isOverflowing && (
          <IconButton
            size="sm"
            aria-label={`${name} 메모 펼치기`}
            aria-expanded={false}
            onClick={handleOpen}
          >
            <Image src={chevDownIcon} alt="" />
          </IconButton>
        )}
      </div>
    </TableCell>
  );
}
