"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageFlow } from "@/components/PageFlow";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const admin = pathname.startsWith("/admin");

  if (admin) {
    return <PageFlow>{children}</PageFlow>;
  }

  return (
    <>
      <Header />
      <PageFlow>
        <main>{children}</main>
      </PageFlow>
      <Footer />
    </>
  );
}
