import { headers } from "next/headers";
import type { ReactNode } from "react";
import { Suspense } from "react";

import { AdminAccessGate } from "@/components/admin/AdminAccessGate";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { isLocalAdminPreview } from "@/lib/admin-preview";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  if (process.env.NODE_ENV === "development") {
    return (
      <Suspense>
        <LocalAdminLayout>{children}</LocalAdminLayout>
      </Suspense>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}

async function LocalAdminLayout({ children }: { children: ReactNode }) {
  const host = (await headers()).get("host") ?? "";
  return (
    <AdminShell preview={isLocalAdminPreview(host)}>{children}</AdminShell>
  );
}

function AdminShell({
  children,
  preview = false,
}: {
  children: ReactNode;
  preview?: boolean;
}) {
  const content = (
    <div className="flex min-h-screen">
      <Suspense fallback={<div className="w-60 shrink-0" />}>
        <AdminSidebar preview={preview} />
      </Suspense>
      <main className="flex-1">
        {preview && (
          <p className="bg-primary-10 px-4 py-2 text-sm text-gray-70">
            로컬 관리자 미리보기 · API 연결 없음
          </p>
        )}
        {children}
      </main>
    </div>
  );

  return preview ? content : <AdminAccessGate>{content}</AdminAccessGate>;
}
