import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

// 페이지·섹션 제목과 설명 (시안 ADMIN/Title)
const titleVariants = cva("flex flex-col", {
  variants: {
    // page: 제목 20 + 간격 6 / section: 제목 18 + 간격 4
    level: {
      page: "gap-1.5",
      section: "gap-1",
    },
  },
  defaultVariants: {
    level: "page",
  },
});

const headingVariants = cva("font-bold text-gray-70", {
  variants: {
    level: {
      page: "text-xl",
      section: "text-lg",
    },
  },
  defaultVariants: {
    level: "page",
  },
});

type TitleProps = {
  title: string;
  description?: string;
  level?: "page" | "section";
  className?: string;
};

function Title({ title, description, level = "page", className }: TitleProps) {
  // 페이지 제목: h1, 섹션 제목: h2
  const Heading = level === "page" ? "h1" : "h2";

  return (
    <div className={cn(titleVariants({ level }), className)}>
      <Heading className={headingVariants({ level })}>{title}</Heading>
      {description && <p className="text-sm text-gray-40">{description}</p>}
    </div>
  );
}

export { Title, titleVariants };
