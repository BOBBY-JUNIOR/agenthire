"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  FileText,
  Lock,
  Search,
  Send,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { CredentialBadge } from "@/components/CredentialBadge";
import { PrivacyAnimation } from "@/components/PrivacyAnimation";
import { Button } from "@/components/ui/Button";
import { credentials, jobMatches } from "@/lib/data";

export default function CandidateApply() {
  const [selectedJob, setSelectedJob] = useState(jobMatches[0]);
  const [selectedCredentials, setSelectedCredentials] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(credentials.map((credential) => [credential.id, credential.shared]))
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sharedClaims = useMemo(
    () =>
      credentials
        .filter((credential) => selectedCredentials[credential.id] && !credential.locked)
        .flatMap((credential) => credential.claims),
    [selectedCredentials]
  );

  const startSubmit = () => {
    setIsSubmitting(true);
    window.setTimeout(() => setIsSubmitting(false), 3900);
  };

  return (
    <main className="min-h-screen bg-navy px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center md:justify-between">
          <div>
            <Link className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white" href="/candidate">
              <ArrowLeft className="h-4 w-4" />
              Back to dashboard
            </Link>
            <h1 className="mt-4 text-3xl font-black tracking-normal sm:text-4xl">
              Agent application flow
            </h1>
            <p className="mt-2 max-w-2xl text-slate-400">
              Match a role, review the cover letter, and authorize selective disclosure.
            </p>
          </div>
          <Button disabled={isSubmitting} onClick={startSubmit} size="lg" variant="success">
            <Send className="h-5 w-5" />
            Authorize Agent to Apply
          </Button>
        </header>

        <div className="mt-6 grid gap-5 lg:grid-cols-[0.84fr_1.16fr]">
          <section className="glass rounded-lg p-5">
            <label className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200" htmlFor="job-search">
              Search jobs
            </label>
            <div className="mt-3 flex h-12 items-center gap-3 rounded-md border border-white/10 bg-black/20 px-3">
              <Search className="h-5 w-5 text-blue-200" />
              <input
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                defaultValue="Find jobs matching my profile"
                id="job-search"
              />
            </div>

            <div className="mt-5 grid gap-3">
              {jobMatches.map((job) => (
                <button
                  className={`rounded-md border p-4 text-left transition ${
                    selectedJob.company === job.company
                      ? "border-electric/50 bg-electric/[0.12] shadow-glow"
                      : "border-white/10 bg-white/[0.055] hover:bg-white/10"
                  }`}
                  key={job.company}
                  onClick={() => setSelectedJob(job)}
                  type="button"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-black text-white">{job.role}</p>
                      <p className="mt-1 text-sm text-slate-400">{job.company}</p>
                    </div>
                    <span className="rounded-md border border-verified/25 bg-verified/10 px-2 py-1 text-sm font-black text-emerald-200">
                      {job.score}%
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{job.stack}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="grid gap-5">
            <div className="glass rounded-lg p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-md border border-electric/30 bg-electric/[0.12] text-blue-200">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
                    GLM-5 Draft
                  </p>
                  <h2 className="text-xl font-black text-white">Tailored cover letter</h2>
                </div>
              </div>
              <div className="mt-5 rounded-md border border-white/10 bg-black/20 p-4">
                <p className="leading-7 text-slate-200">
                  I am excited to apply for the {selectedJob.role} role at {selectedJob.company}.
                  My verified credentials show production experience with React, TypeScript,
                  Next.js, and privacy-first product workflows. AgentHire will share only the
                  authorized education, work history, and skills claims selected below.
                </p>
              </div>
            </div>

            <div className="glass rounded-lg p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
                    Credential disclosure
                  </p>
                  <h2 className="mt-1 text-xl font-black text-white">Select verified claims</h2>
                </div>
                <span className="rounded-md border border-verified/25 bg-verified/10 px-3 py-2 text-sm font-bold text-emerald-200">
                  {sharedClaims.length} claims selected
                </span>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {credentials.map((credential) => (
                  <label
                    className="cursor-pointer rounded-lg border border-white/[0.08] bg-black/10 p-3"
                    key={credential.id}
                  >
                    <CredentialBadge
                      compact
                      credential={{
                        ...credential,
                        shared: selectedCredentials[credential.id]
                      }}
                      selected={selectedCredentials[credential.id] && !credential.locked}
                    />
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-slate-400">
                        {credential.locked ? "Locked by policy" : "Share this VC"}
                      </span>
                      <input
                        checked={selectedCredentials[credential.id] && !credential.locked}
                        className="h-5 w-5 accent-emerald-400"
                        disabled={credential.locked}
                        onChange={(event) =>
                          setSelectedCredentials((current) => ({
                            ...current,
                            [credential.id]: event.target.checked
                          }))
                        }
                        type="checkbox"
                      />
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <PrivacyAnimation compact />
          <section className="glass rounded-lg p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
              Submission sequence
            </p>
            <div className="mt-5 grid gap-3">
              <Step active={isSubmitting} icon={Send} text="Agent submitting application" />
              <Step active={isSubmitting} icon={BadgeCheck} text="Credentials being verified" />
              <Step active={isSubmitting} icon={Lock} text="Private fields being withheld" />
              <Step active={isSubmitting} icon={ShieldCheck} text="Employer notified with verified claims" />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function Step({
  active,
  icon: Icon,
  text
}: {
  active: boolean;
  icon: typeof FileText;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.055] p-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-electric/25 bg-electric/10 text-blue-200">
        {active ? <CheckCircle2 className="h-5 w-5 text-emerald-300" /> : <Icon className="h-5 w-5" />}
      </div>
      <span className="text-sm font-semibold text-slate-200">{text}</span>
    </div>
  );
}
