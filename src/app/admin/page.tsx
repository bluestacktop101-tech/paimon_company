import type { Metadata } from "next";
import { AdminDesk } from "@/components/AdminDesk";

export const metadata: Metadata = {
  title: "Candidates",
  description: "Review career applications.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDesk />;
}
