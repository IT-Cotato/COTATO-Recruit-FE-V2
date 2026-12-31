import { cn } from "@/lib/utils";

type AnswerProps = {
  text: string;
  className?: string;
};

// 지원자가 쓴 답변 (읽기 전용, 시안 ADMIN/Answer)
function Answer({ text, className }: AnswerProps) {
  return (
    <p
      className={cn(
        "w-full rounded-lg bg-gray-05 p-4 text-sm leading-[1.6] break-words whitespace-pre-wrap text-gray-60",
        className,
      )}
    >
      {text}
    </p>
  );
}

export { Answer };
