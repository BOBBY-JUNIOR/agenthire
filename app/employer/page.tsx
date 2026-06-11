import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  Home,
  Lock,
  MessageSquareText,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { applications } from "@/lib/data";

export default function EmployerDashboard() {
  return (
    <main className="min-h-screen bg-navy px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center md:justify-between">
          <div>
            <Link className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white" href="/">
              <Home className="h-4 w-4" />
              AgentHire
            </Link>
            <h1 className="mt-4 text-3xl font-black tracking-normal sm:text-4xl">
              Employer review console
            </h1>
            <p className="mt-2 max-w-2xl text-slate-400">
              See candidate qualification proofs without receiving unauthorized private data.
            </p>
          </div>
          <div className="rounded-md border border-electric/30 bg-electric/10 px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-bold text-blue-100">
              <Building2 className="h-4 w-4" />
              Employer tenant claimed
            </div>
          </div>
        </header>

        <section className="mt-6 grid gap-5">
          {applications.map((application) => (
            <article className="glass rounded-lg p-5" key={application.id}>
              <div className="grid gap-5 lg:grid-cols-[0.86fr_1.14fr]">
                <div>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
                        {application.received}
                      </p>
                      <h2 className="mt-2 text-2xl font-black text-white">{application.alias}</h2>
                      <p className="mt-1 text-slate-400">
                        {application.role} at {application.company}
                      </p>
                    </div>
                    <span className="inline-flex h-11 items-center rounded-md border border-verified/25 bg-verified/10 px-3 text-sm font-black text-emerald-200">
                      {application.match}% match
                    </span>
                  </div>

                  <div className="mt-5 grid gap-2">
                    {application.verifiedClaims.map((claim) => (
                      <div
                        className="flex items-center gap-2 rounded-md border border-verified/25 bg-verified/10 px-3 py-2 text-sm font-semibold text-emerald-100"
                        key={claim}
                      >
                        <BadgeCheck className="h-4 w-4 shrink-0" />
                        <span className="min-w-0 break-words">{claim}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <Button variant="secondary">
                      <MessageSquareText className="h-4 w-4" />
                      Request More Info
                    </Button>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="rounded-md border border-withheld/25 bg-withheld/[0.08] p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-red-100">
                      <Lock className="h-4 w-4" />
                      Withheld data
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {application.withheld.map((item) => (
                        <div
                          className="flex items-center gap-2 rounded-md border border-withheld/25 bg-black/20 px-3 py-2 text-sm text-red-100"
                          key={item}
                        >
                          <Lock className="h-4 w-4 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-md border border-white/10 bg-white/[0.055] p-4">
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-100">
                      <ShieldCheck className="h-4 w-4 text-blue-200" />
                      AI-generated interview questions
                    </div>
                    <div className="grid gap-2">
                      {application.questions.map((question, index) => (
                        <div
                          className="rounded-md border border-white/10 bg-black/20 p-3 text-sm leading-6 text-slate-300"
                          key={question}
                        >
                          <span className="mr-2 font-black text-blue-200">Q{index + 1}</span>
                          {question}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
