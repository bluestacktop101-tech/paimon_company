"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { CAREER_RESUMES_BUCKET, getSupabase, isSupabaseConfigured } from "@/lib/supabase";

function cryptoWalletInstalled() {
  if (typeof window === "undefined") return false;
  const browser = window as Window & {
    ethereum?: unknown;
    solana?: unknown;
    phantom?: { solana?: unknown };
    coinbaseWalletExtension?: unknown;
    okxwallet?: unknown;
    trustwallet?: unknown;
    backpack?: unknown;
  };
  return Boolean(
    browser.ethereum ||
      browser.solana ||
      browser.phantom?.solana ||
      browser.coinbaseWalletExtension ||
      browser.okxwallet ||
      browser.trustwallet ||
      browser.backpack,
  );
}

function emptyToNull(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function ApplyForm({
  defaultRole,
  roles = [],
}: {
  defaultRole?: string;
  roles?: string[];
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resumeName, setResumeName] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = emptyToNull(data.get("name"));
    const email = emptyToNull(data.get("email"));
    const workLocation = emptyToNull(data.get("workLocation"));
    const resume = data.get("resume");

    if (!name || !email || !workLocation) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (!(resume instanceof File) || resume.size === 0) {
      setStatus("error");
      setErrorMessage("Please upload your resume.");
      return;
    }

    try {
      if (!isSupabaseConfigured) {
        throw new Error(
          `Applications are temporarily unavailable. Please email ${site.email} with your resume.`,
        );
      }

      const supabase = getSupabase();
      const safeName = resume.name.replace(/[^\w.\-]+/g, "_");
      const path = `${Date.now()}-${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage.from(CAREER_RESUMES_BUCKET).upload(path, resume, {
        cacheControl: "3600",
        upsert: false,
        contentType: resume.type || "application/octet-stream",
      });

      if (uploadError) {
        throw new Error(uploadError.message || "Resume upload failed.");
      }

      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: emptyToNull(data.get("role")) ?? defaultRole ?? null,
          name,
          email,
          linkedin: emptyToNull(data.get("linkedin")),
          github: emptyToNull(data.get("github")),
          workLocation,
          resumePath: path,
          phone: emptyToNull(data.get("phone")),
          telegram: emptyToNull(data.get("telegram")),
          coverLetter: emptyToNull(data.get("coverLetter")),
          blockchainProject: emptyToNull(data.get("blockchainProject")),
          walletInstalled: cryptoWalletInstalled(),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(payload.error || "Could not save application.");
      }

      form.reset();
      setResumeName(null);
      setStatus("sent");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="apply-success" data-reveal>
        <p className="kicker">Application received</p>
        <h2>Thank you — we’ll review your application.</h2>
        <p>
          A hiring lead typically responds within a few business days. Questions? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <div className="hero-actions">
          <Link href="/careers" className="btn btn-primary">
            Back to careers
          </Link>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setStatus("idle");
              setErrorMessage(null);
              setResumeName(null);
            }}
          >
            Submit another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form apply-form" onSubmit={(event) => void onSubmit(event)} encType="multipart/form-data">
      {roles.length > 0 ? (
        <label>
          Role
          <select name="role" defaultValue={defaultRole ?? ""}>
            <option value="">Select a role</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </label>
      ) : defaultRole ? (
        <input type="hidden" name="role" value={defaultRole} />
      ) : null}

      {defaultRole && roles.length === 0 ? (
        <p className="note">
          Applying for <strong>{defaultRole}</strong>
        </p>
      ) : null}

      <div className="apply-grid">
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>

      <label>
        Resume
        <input
          name="resume"
          type="file"
          required
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(event) => setResumeName(event.target.files?.[0]?.name ?? null)}
        />
        <span className="note">PDF or Word · {resumeName ?? "No file selected"}</span>
      </label>

      <div className="apply-grid">
        <label>
          LinkedIn profile
          <input name="linkedin" type="url" placeholder="https://linkedin.com/in/…" />
        </label>
        <label>
          GitHub URL
          <input name="github" type="url" placeholder="https://github.com/…" />
        </label>
      </div>

      <div className="apply-grid">
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          Telegram
          <input name="telegram" placeholder="@username" />
        </label>
      </div>

      <label>
        Anticipated work location
        <input
          name="workLocation"
          required
          autoComplete="address-level2"
          placeholder="San Francisco, CA"
        />
      </label>

      <label>
        Cover letter
        <textarea name="coverLetter" placeholder="Optional — a short note on what you've built and why this role." />
      </label>

      <label>
        What blockchain project are you most excited about, and how do you interact with it?
        <textarea
          name="blockchainProject"
          placeholder="Tell us about a project you follow, use, or contribute to…"
        />
      </label>

      {status === "error" && errorMessage ? (
        <p className="form-error" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <button className="btn btn-primary" type="submit" disabled={status === "submitting"} data-magnetic>
        {status === "submitting" ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}
