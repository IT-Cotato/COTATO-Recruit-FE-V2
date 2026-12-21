import { cn } from "@/lib/utils";

interface MemberCountCardProps {
  label: string;
  count: number;
  isHighlighted?: boolean;
}

export const MemberCountCard = ({
  label,
  count,
  isHighlighted = false,
}: MemberCountCardProps) => {
  return (
    <div className="rounded-xl border border-gray-10 p-5">
      <p className="text-sm text-gray-40">{label}</p>
      <p
        className={cn(
          "mt-1.5 text-xl font-bold text-gray-70",
          isHighlighted && "text-primary-60",
        )}
      >
        {count}명
      </p>
    </div>
  );
};
