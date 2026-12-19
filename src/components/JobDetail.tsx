import Link from "next/link";
import type { ReactNode } from "react";
import { jobs } from "@/content/careers";
import type { JobPosting } from "@/content/types";
import { site } from "@/lib/site";

const toc = [
  { id: "about", label: "The role" },
  { id: "responsibilities", label: "What you'll do" },
  { id: "requirements", label: "Requirements" },
  { id: "nice-to-have", label: "Nice to have" },
  { id: "tech-stack", label: "Tech stack" },
  { id: "benefits", label: "Why join" },
  { id: "success", label: "Success looks like" },
  { id: "hiring", label: "Hiring process" },
  { id: "apply", label: "How to apply" },
] as const;

function JdSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="jd-section">
      <h2>{title}</h2>
      {description ? <p className="note">{description}</p> : null}
      <div>{children}</div>
    </section>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="jd-list">
      {items.map((item, index) => (
        <li key={item}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <p>{item}</p>
        </li>
      ))}
    </ol>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="jd-bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function JobDetail({ job }: { job: JobPosting }) {
  const related = jobs
    .filter((item) => item.slug !== job.slug)
    .filter((item) => item.department === job.department)
    .slice(0, 3);
  const relatedFallback =
    related.length > 0 ? related : jobs.filter((item) => item.slug !== job.slug).slice(0, 3);

  const sections = toc.filter((item) => {
    if (item.id === "nice-to-have") return job.niceToHave.length > 0;
    if (item.id === "benefits") return job.benefits.length > 0;
    if (item.id === "tech-stack") return Boolean(job.techStack?.length);
    if (item.id === "success") return Boolean(job.successLooksLike?.length);
    if (item.id === "hiring") return Boolean(job.hiringProcess?.length);
    return true;
  });

  const applyHref = `/apply?role=${encodeURIComponent(job.title)}`;

  return (
    <>
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <Link href="/careers" className="back-link">
            All open roles
          </Link>
          <p className="kicker">Full JD · {job.department}</p>
          <h1>{job.title}</h1>
          <p className="lead">{job.summary}</p>
          <p className="career-place">
            {job.location} / {job.type} / {job.team}
            {job.stage ? ` / ${job.stage}` : ""}
          </p>
          <nav className="career-filters" aria-label="Job description sections">
            {sections.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hero-actions">
            <Link href={applyHref} className="btn btn-primary" data-magnetic>
              Apply for this role
            </Link>
            <Link href="/careers" className="btn btn-ghost">
              All roles
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="wrap jd-layout">
          <article>
            <JdSection id="about" title="The role">
              <p className="lead">{job.about}</p>
            </JdSection>

            <JdSection id="responsibilities" title="What you'll do">
              <NumberedList items={job.responsibilities} />
            </JdSection>

            <JdSection
              id="requirements"
              title="What we're looking for"
              description="Must-have experience and skills for this role."
            >
              <NumberedList items={job.requirements} />
            </JdSection>

            {job.niceToHave.length > 0 ? (
              <JdSection id="nice-to-have" title="Nice to have">
                <BulletList items={job.niceToHave} />
              </JdSection>
            ) : null}

            {job.techStack?.length ? (
              <JdSection id="tech-stack" title="Tech stack">
                <ul className="jd-tags">
                  {job.techStack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </JdSection>
            ) : null}

            {job.benefits.length > 0 ? (
              <JdSection id="benefits" title="Why join">
                <BulletList items={job.benefits} />
              </JdSection>
            ) : null}

            {job.successLooksLike?.length ? (
              <JdSection id="success" title="What success looks like">
                <NumberedList items={job.successLooksLike} />
              </JdSection>
            ) : null}

            {job.hiringProcess?.length ? (
              <JdSection id="hiring" title="Hiring process">
                <NumberedList items={job.hiringProcess} />
              </JdSection>
            ) : null}

            <JdSection
              id="apply"
              title="How to apply"
              description="We review every relevant profile. Keep it concise and concrete."
            >
              <BulletList items={job.howToApply ?? []} />
              <div className="hero-actions" style={{ marginTop: 24 }}>
                <Link href={applyHref} className="btn btn-primary" data-magnetic>
                  Apply for {job.title}
                </Link>
                <a
                  className="btn btn-ghost"
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                >
                  {site.email}
                </a>
              </div>
            </JdSection>
          </article>

          <aside className="jd-aside">
            <div className="jd-card">
              <p className="kicker">Apply</p>
              <h2>{job.title}</h2>
              <dl>
                <div>
                  <dt>Location</dt>
                  <dd>{job.location}</dd>
                </div>
                <div>
                  <dt>Department</dt>
                  <dd>{job.department}</dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>{job.team}</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{job.type}</dd>
                </div>
              </dl>
              <Link href={applyHref} className="btn btn-primary" data-magnetic>
                Apply for this role
              </Link>
              <a
                className="btn btn-ghost"
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
              >
                Email your CV
              </a>
            </div>
          </aside>
        </div>
      </section>

      {relatedFallback.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <h2>Other roles</h2>
              <Link href="/careers">View all</Link>
            </div>
            <ul className="career-list">
              {relatedFallback.map((item) => (
                <li key={item.slug}>
                  <Link href={`/careers/${item.slug}`} className="career-row">
                    <div>
                      <p className="career-meta">
                        {item.department} · {item.type}
                      </p>
                      <h2>{item.title}</h2>
                      <p>{item.summary}</p>
                    </div>
                    <span>Full JD</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
