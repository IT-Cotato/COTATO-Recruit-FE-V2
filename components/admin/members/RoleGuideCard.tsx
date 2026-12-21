import { cn } from "@/lib/utils";
import { type EditableRole, ROLE_LABELS } from "@/types/member";

const ROLE_GUIDES: { role: EditableRole; description: string; badgeStyle: string }[] = [
  {
    role: "MEMBER",
    description: "지원서 작성, 지원 현황, 결과 조회",
    badgeStyle: "bg-gray-10 text-gray-50",
  },
  {
    role: "ADMIN",
    description: "어드민 접근 (지원서, 합격자, 콘텐츠 관리)",
    badgeStyle: "border border-primary-30 bg-primary-10 text-primary-60",
  },
];

export const RoleGuideCard = () => {
  return (
    <section className="rounded-xl bg-gray-05 p-5">
      <h2 className="text-sm font-semibold text-gray-60">권한별 범위</h2>
      <ul className="mt-3 flex flex-col gap-2">
        {ROLE_GUIDES.map((guide) => (
          <li key={guide.role} className="flex items-center gap-2.5 text-sm text-gray-50">
            <span
              className={cn(
                "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                guide.badgeStyle,
              )}
            >
              {ROLE_LABELS[guide.role]}
            </span>
            {guide.description}
          </li>
        ))}
      </ul>
    </section>
  );
};
