"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  candidateStatusLabel,
  candidateStatuses,
  type Candidate,
  type CandidateStatus,
} from "@/lib/candidates";
import { setupSql } from "@/lib/setup-sql";

type DeskData = {
  needsMigration: boolean;
  canManage: boolean;
  warning: string | null;
  candidates: Candidate[];
};

async function readJson<T>(response: Response) {
  const payload = (await response.json()) as T & { error?: string };
  if (!response.ok) throw new Error(payload.error || "Request failed.");
  return payload;
}

export function AdminDesk() {
  const [authenticated, setAuthenticated] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void fetch("/api/admin/session")
      .then((response) => response.json())
      .then((payload: { authenticated?: boolean; configured?: boolean }) => {
        setAuthenticated(Boolean(payload.authenticated));
        setConfigured(payload.configured !== false);
        setReady(true);
      })
      .catch(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <div className="admin-shell">
        <p className="note">Loading…</p>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-head">
        <div>
          <p className="kicker">Paimon Finance Tech</p>
          <h1>Candidates</h1>
        </div>
        {authenticated ? (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              void fetch("/api/admin/logout", { method: "POST" }).then(() => setAuthenticated(false));
            }}
          >
            Sign out
          </button>
        ) : null}
      </header>
      {authenticated ? (
        <CandidateDesk />
      ) : (
        <LoginPanel configured={configured} onLogin={() => setAuthenticated(true)} />
      )}
    </div>
  );
}

function LoginPanel({
  configured,
  onLogin,
}: {
  configured: boolean;
  onLogin: () => void;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      await readJson(response);
      onLogin();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not sign in.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="form admin-login" onSubmit={(event) => void submit(event)}>
      <h2>Sign in</h2>
      <p className="note">Review applications submitted from the careers page.</p>
      {configured ? null : (
        <p className="form-error" role="alert">
          This server cannot see ADMIN_PASSWORD and ADMIN_SESSION_SECRET. Add both to the
          environment, then restart. The secret must be at least 32 characters.
        </p>
      )}
      <label>
        Password
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-primary" type="submit" disabled={pending || !configured}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

function CandidateDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [queryText, setQueryText] = useState("");
  const [statusFilter, setStatusFilter] = useState<CandidateStatus | "all">("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function load() {
    setError(null);
    try {
      const payload = await readJson<DeskData>(await fetch("/api/admin/candidates"));
      setData(payload);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load candidates.");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const candidates = data?.candidates ?? [];
  const roles = useMemo(() => {
    const names = new Set<string>();
    for (const candidate of candidates) {
      if (candidate.role) names.add(candidate.role);
    }
    return [...names].sort((a, b) => a.localeCompare(b));
  }, [candidates]);

  const visible = candidates.filter((candidate) => {
    if (statusFilter !== "all" && candidate.status !== statusFilter) return false;
    if (roleFilter !== "all" && candidate.role !== roleFilter) return false;
    const haystack = [candidate.name, candidate.email, candidate.role, candidate.workLocation]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(queryText.trim().toLowerCase());
  });

  const selected = visible.find((candidate) => candidate.id === selectedId) ?? visible[0] ?? null;

  async function save(candidate: Candidate, status: CandidateStatus, notes: string) {
    setActionError(null);
    try {
      await readJson(
        await fetch("/api/admin/candidates/update", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: candidate.id, status, notes }),
        }),
      );
      await load();
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Could not save.");
    }
  }

  async function remove(candidate: Candidate) {
    setActionError(null);
    try {
      await readJson(
        await fetch("/api/admin/candidates/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: candidate.id }),
        }),
      );
      setSelectedId(null);
      await load();
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Could not delete.");
    }
  }

  async function openResume(candidate: Candidate) {
    setActionError(null);
    try {
      const result = await readJson<{ url: string }>(
        await fetch("/api/admin/resume", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: candidate.id }),
        }),
      );
      window.open(result.url, "_blank", "noopener,noreferrer");
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Could not open the resume.");
    }
  }

  return (
    <div>
      {data?.needsMigration ? (
        <section className="admin-setup">
          <h2>One-time database setup</h2>
          <p className="note">
            {data.warning} Paste this into the Supabase SQL editor, run it, then check again. The
            first check stores the admin password from the server.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                void navigator.clipboard.writeText(setupSql).then(() => {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2000);
                });
              }}
            >
              {copied ? "Copied" : "Copy SQL"}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => void load()}>
              Check again
            </button>
          </div>
          <pre>{setupSql}</pre>
        </section>
      ) : null}

      <div className="admin-filters">
        <input
          value={queryText}
          onChange={(event) => setQueryText(event.target.value)}
          placeholder="Search name, email, role"
          aria-label="Search candidates"
        />
        <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)} aria-label="Filter by role">
          <option value="all">All roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(event) => {
            const value = event.target.value;
            setStatusFilter(value === "all" ? "all" : (value as CandidateStatus));
          }}
          aria-label="Filter by status"
        >
          <option value="all">All statuses</option>
          {candidateStatuses.map((status) => (
            <option key={status} value={status}>
              {candidateStatusLabel[status]}
            </option>
          ))}
        </select>
        <p className="note">{data ? `${visible.length} shown` : "Loading…"}</p>
      </div>

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      {actionError ? (
        <p className="form-error" role="alert">
          {actionError}
        </p>
      ) : null}

      <div className="admin-grid">
        <ul className="admin-list">
          {visible.length === 0 && data ? <li className="note">No applications match.</li> : null}
          {visible.map((candidate) => (
            <li key={candidate.id}>
              <button type="button" onClick={() => setSelectedId(candidate.id)} className={selected?.id === candidate.id ? "is-active" : undefined}>
                <span>
                  <strong>{candidate.name}</strong>
                  <em>
                    {candidate.role ?? "General application"} · {formatWhen(candidate.createdAt)}
                    {candidate.applicantOs ? ` · ${candidate.applicantOs}` : ""}
                    {walletLabel(candidate.walletInstalled) ? ` · ${walletLabel(candidate.walletInstalled)}` : ""}
                  </em>
                </span>
                <StatusBadge status={candidate.status} />
              </button>
            </li>
          ))}
        </ul>

        {selected ? (
          <CandidateDetail
            key={selected.id}
            candidate={selected}
            canManage={data?.canManage === true}
            onSave={save}
            onDelete={remove}
            onResume={openResume}
          />
        ) : (
          <div className="admin-empty">Select a candidate to review their application.</div>
        )}
      </div>
    </div>
  );
}

function CandidateDetail({
  candidate,
  canManage,
  onSave,
  onDelete,
  onResume,
}: {
  candidate: Candidate;
  canManage: boolean;
  onSave: (candidate: Candidate, status: CandidateStatus, notes: string) => Promise<void>;
  onDelete: (candidate: Candidate) => Promise<void>;
  onResume: (candidate: Candidate) => Promise<void>;
}) {
  const [status, setStatus] = useState<CandidateStatus>(candidate.status);
  const [notes, setNotes] = useState(candidate.notes ?? "");
  const [pending, setPending] = useState<"save" | "delete" | "resume" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function run(kind: "save" | "delete" | "resume") {
    setPending(kind);
    try {
      if (kind === "save") await onSave(candidate, status, notes);
      if (kind === "delete") await onDelete(candidate);
      if (kind === "resume") await onResume(candidate);
    } finally {
      setPending(null);
    }
  }

  return (
    <article className="admin-detail">
      <div className="admin-detail-head">
        <div>
          <h2>{candidate.name}</h2>
          <p className="note">{candidate.role ?? "General application"}</p>
        </div>
        <StatusBadge status={status} />
      </div>
      <dl>
        <Row label="Email" value={candidate.email} href={`mailto:${candidate.email}`} />
        <Row label="Phone" value={candidate.phone} />
        <Row label="Location" value={candidate.workLocation} />
        <Row label="Telegram" value={candidate.telegram} />
        <Row label="LinkedIn" value={candidate.linkedin} href={candidate.linkedin} />
        <Row label="GitHub" value={candidate.github} href={candidate.github} />
        <Row label="Applied" value={formatWhen(candidate.createdAt)} />
        <Row label="IP" value={candidate.applicantIp} />
        <Row label="OS" value={candidate.applicantOs} />
        <Row label="Wallet" value={walletLabel(candidate.walletInstalled) || "—"} />
      </dl>
      <label>
        Status
        <select
          value={status}
          disabled={!canManage || pending !== null}
          onChange={(event) => setStatus(event.target.value as CandidateStatus)}
        >
          {candidateStatuses.map((item) => (
            <option key={item} value={item}>
              {candidateStatusLabel[item]}
            </option>
          ))}
        </select>
      </label>
      <label>
        Notes
        <textarea
          value={notes}
          disabled={!canManage || pending !== null}
          onChange={(event) => setNotes(event.target.value)}
          rows={4}
          placeholder="Interview notes, next step, or why this person is on hold."
        />
      </label>
      <div className="hero-actions">
        <button type="button" className="btn btn-primary" disabled={!canManage || pending !== null} onClick={() => void run("save")}>
          {pending === "save" ? "Saving…" : "Save"}
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          disabled={!candidate.resumePath || pending !== null}
          onClick={() => void run("resume")}
        >
          {pending === "resume" ? "Opening…" : "Open resume"}
        </button>
        {confirmDelete ? (
          <button type="button" className="btn btn-ghost" disabled={!canManage || pending !== null} onClick={() => void run("delete")}>
            {pending === "delete" ? "Deleting…" : "Confirm delete"}
          </button>
        ) : (
          <button type="button" className="btn btn-ghost" disabled={!canManage || pending !== null} onClick={() => setConfirmDelete(true)}>
            Delete
          </button>
        )}
      </div>
      {candidate.coverLetter ? (
        <section>
          <h3>Cover letter</h3>
          <p>{candidate.coverLetter}</p>
        </section>
      ) : null}
      {candidate.blockchainProject ? (
        <section>
          <h3>Blockchain project</h3>
          <p>{candidate.blockchainProject}</p>
        </section>
      ) : null}
    </article>
  );
}

function Row({ label, value, href }: { label: string; value: string | null; href?: string | null }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {value && href ? (
          <a href={href} target="_blank" rel="noreferrer">
            {value}
          </a>
        ) : (
          (value ?? "—")
        )}
      </dd>
    </div>
  );
}

function StatusBadge({ status }: { status: CandidateStatus }) {
  return <span className={`status-badge status-${status}`}>{candidateStatusLabel[status]}</span>;
}

function walletLabel(installed: boolean | null) {
  if (installed === true) return "Installed";
  if (installed === false) return "Not installed";
  return "";
}

function formatWhen(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value || "—";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
