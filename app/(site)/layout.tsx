import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site/SiteHeader";
import { authClient } from "@/lib/auth";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader checkSession={authClient !== null} />
      {children}
    </>
  );
}
