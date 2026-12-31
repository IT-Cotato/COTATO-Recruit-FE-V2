import { cn } from "@/lib/utils";

type SummaryCardProps = {
  label: string;
  count: number;
  highlight?: boolean;
  className?: string;
};

export default function SummaryCard({
  label,
  count,
  highlight = false,
  className,
}: SummaryCardProps) {
  return (
    <div
      className={cn(
        "flex min-h-26 flex-col items-start justify-center gap-1.5 rounded-xl border border-gray-10 bg-gray-00 p-5",
        className,
      )}
    >
      <dt className="text-sm text-gray-40">{label}</dt>
      <dd
        className={cn(
          "text-xl font-bold",
          highlight ? "text-primary-60" : "text-gray-70",
        )}
      >
        {count}건
      </dd>
    </div>
  );
}
