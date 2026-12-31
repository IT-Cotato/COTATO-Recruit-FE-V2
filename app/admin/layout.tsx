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
      <main className="flex min-w-0 flex-1 flex-col">{children}</main>
    </div>
  );

  return preview ? content : <AdminAccessGate>{content}</AdminAccessGate>;
}
