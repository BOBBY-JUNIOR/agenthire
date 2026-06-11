import Link from "next/link";
import { ArrowRight, Home, Search, ShieldCheck } from "lucide-react";
import { AgentFeed } from "@/components/AgentFeed";
import { Button } from "@/components/ui/Button";
import { VaultPanel } from "@/components/VaultPanel";

export default function CandidateDashboard() {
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
              Candidate command center
            </h1>
            <p className="mt-2 max-w-2xl text-slate-400">
              Review your vault, choose disclosure settings, and watch the agent operate.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/candidate/apply">
              <Button className="w-full sm:w-auto">
                <Search className="h-4 w-4" />
                Find matching jobs
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button className="w-full sm:w-auto" variant="secondary">
              <ShieldCheck className="h-4 w-4" />
              Audit Trail
            </Button>
          </div>
        </header>

        <div className="mt-6 grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
          <VaultPanel />
          <AgentFeed />
        </div>
      </div>
    </main>
  );
}
