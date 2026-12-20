import { Suspense } from "react";

import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen">
      <Suspense fallback={<div className="w-60 shrink-0" />}>
        <AdminSidebar />
      </Suspense>
      <main className="flex-1">{children}</main>
    </div>
  );
}
