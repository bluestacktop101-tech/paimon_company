"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { JobDepartment, JobPosting } from "@/content/types";

const FILTER_ORDER: Array<"All" | JobDepartment> = [
  "All",
  "Engineering",
  "Product",
  "Design",
  "Data",
  "Operations",
  "Trust",
];

export function CareersBoard({ jobs }: { jobs: JobPosting[] }) {
  const [filter, setFilter] = useState<"All" | JobDepartment>("All");

  const counts = useMemo(() => {
    const next: Record<string, number> = { All: jobs.length };
    for (const job of jobs) {
      next[job.department] = (next[job.department] ?? 0) + 1;
    }
    return next;
  }, [jobs]);

  const filters = FILTER_ORDER.filter((key) => key === "All" || (counts[key] ?? 0) > 0);
  const visible = filter === "All" ? jobs : jobs.filter((job) => job.department === filter);

  if (jobs.length === 0) {
    return (
      <p className="lead">
        No open roles right now. We still review strong builders —{" "}
        <Link href="/apply" style={{ color: "var(--accent)" }}>
          introduce yourself
        </Link>
        .
      </p>
    );
  }

  return (
    <div>
      <div className="career-filters" role="tablist" aria-label="Filter open roles by department">
        {filters.map((key) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              className={active ? "is-active" : undefined}
              onClick={() => setFilter(key)}
            >
              {key}
              <span>{counts[key] ?? 0}</span>
            </button>
          );
        })}
      </div>

      <ul className="career-list">
        {visible.map((job, index) => (
          <li key={job.slug} data-reveal style={{ ["--d" as string]: `${Math.min(index, 8) * 0.03}s` }}>
            <Link href={`/careers/${job.slug}`} className="career-row">
              <div>
                <p className="career-meta">
                  {job.department} / {job.type}
                </p>
                <h2>{job.title}</h2>
                <p className="career-place">
                  {job.location}
                  {job.stage ? ` · ${job.stage}` : ""}
                </p>
                <p>{job.summary}</p>
              </div>
              <span>View full JD</span>
            </Link>
          </li>
        ))}
      </ul>

      {visible.length === 0 ? <p className="note">No open roles in this department.</p> : null}
    </div>
  );
}
