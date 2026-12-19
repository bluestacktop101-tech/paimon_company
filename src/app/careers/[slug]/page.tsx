import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JobDetail } from "@/components/JobDetail";
import { getJob, jobs } from "@/content/careers";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return { title: "Role" };
  return { title: job.title, description: job.summary };
}

export default async function CareerRolePage({ params }: Props) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();
  return <JobDetail job={job} />;
}
