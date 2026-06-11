import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  EyeOff,
  FileCheck2,
  Lock,
  Network,
  ShieldCheck,
  Sparkles,
  UserRound
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PrivacyAnimation } from "@/components/PrivacyAnimation";
import { statCards } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-navy text-white">
      <section className="relative min-h-[92vh] overflow-hidden px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <Image
          alt="AgentHire privacy-preserving recruitment interface"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.46]"
          fill
          priority
          src="/agenthire-privacy-hero.png"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/[0.82] to-navy/[0.35]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent" />
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-6">
          <Link className="inline-flex items-center gap-2 text-sm font-black" href="/">
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-electric/[0.35] bg-electric/[0.15] text-blue-100">
              <ShieldCheck className="h-5 w-5" />
            </span>
            AgentHire
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            <Link
              className="rounded-md px-3 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
              href="/candidate"
            >
              Candidate
            </Link>
            <Link
              className="rounded-md px-3 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
              href="/employer"
            >
              Employer
            </Link>
            <Link
              className="rounded-md px-3 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
              href="/verify/demo-vc"
            >
              Verify VC
            </Link>
          </nav>
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 pt-20 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:pt-28">
          <div>
            <div className="inline-flex h-9 items-center gap-2 rounded-md border border-verified/25 bg-verified/10 px-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
              <Network className="h-4 w-4" />
              T3N selective disclosure
            </div>
            <h1 className="mt-6 max-w-4xl text-balance text-5xl font-black leading-[0.98] tracking-normal text-white sm:text-6xl lg:text-7xl">
              Your Agent Applies. Your Privacy Stays.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              AgentHire lets candidates store credentials once, then send only verified claims to employers through an AI application agent.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/candidate">
                <Button className="w-full sm:w-auto" size="lg">
                  <UserRound className="h-5 w-5" />
                  I&apos;m a Candidate
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/employer">
                <Button className="w-full sm:w-auto" size="lg" variant="secondary">
                  <Building2 className="h-5 w-5" />
                  I&apos;m an Employer
                </Button>
              </Link>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              {statCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    className="rounded-md border border-white/10 bg-white/[0.065] p-4 backdrop-blur-xl"
                    key={card.label}
                  >
                    <Icon className="h-5 w-5 text-blue-200" />
                    <p className="mt-3 text-2xl font-black">{card.value}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">{card.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:pt-8">
            <PrivacyAnimation />
          </div>
        </div>
      </section>

      <section className="relative px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          <Feature
            icon={FileCheck2}
            title="Candidate vault"
            text="Education, work history, skills, and identity credentials stay in T3N. Locked identity fields never leave the vault."
          />
          <Feature
            icon={BadgeCheck}
            title="Verified claims"
            text="Employers see the qualification claims the candidate allowed: degree, years of experience, and skill proofs."
          />
          <Feature
            icon={EyeOff}
            title="PII withheld"
            text="Passport, address, full legal identity, and document numbers remain redacted in the employer workflow."
          />
        </div>
      </section>
    </main>
  );
}

function Feature({
  icon: Icon,
  title,
  text
}: {
  icon: typeof Lock;
  title: string;
  text: string;
}) {
  return (
    <div className="glass rounded-lg p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-md border border-electric/30 bg-electric/[0.12] text-blue-200">
        <Icon className="h-6 w-6" />
      </div>
      <h2 className="mt-5 text-xl font-black">{title}</h2>
      <p className="mt-3 leading-7 text-slate-300">{text}</p>
    </div>
  );
}
