import { Suspense } from "react";

import { AdminAccessGate } from "@/components/admin/AdminAccessGate";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <AdminAccessGate>
      <div className="flex min-h-screen">
        <Suspense fallback={<div className="w-60 shrink-0" />}>
          <AdminSidebar />
        </Suspense>
        <main className="flex-1">{children}</main>
      </div>
    </AdminAccessGate>
  );
}
