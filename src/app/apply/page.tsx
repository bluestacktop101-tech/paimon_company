import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "@/components/ApplyForm";
import { jobs } from "@/content/careers";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Submit your application for an open role at Paimon Finance Tech. Include your resume and links to work you're proud of.",
};

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;
  const roleTitles = jobs.map((job) => job.title);
  const matched = role
    ? jobs.find((job) => job.title === role || job.slug === role)
    : undefined;
  const defaultRole = matched?.title ?? role;

  return (
    <>
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Careers · Apply</p>
          <h1>{defaultRole ? `Apply for ${defaultRole}` : "Submit your application"}</h1>
          <p className="lead">
            {defaultRole
              ? `Complete the form below for ${defaultRole}. Required fields are marked.`
              : "Submit your application for an open role. Include your resume and links to work you're proud of."}
          </p>
          <Link href="/careers" className="back-link">
            All open roles
          </Link>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap apply-wrap">
          <ApplyForm
            {...(defaultRole ? { defaultRole } : {})}
            roles={defaultRole ? [] : roleTitles}
          />
        </div>
      </section>
    </>
  );
}
