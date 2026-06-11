import Link from "next/link";
import { ArrowLeft, BadgeCheck, CalendarClock, Fingerprint, Lock, ShieldCheck } from "lucide-react";
import { verificationRecord } from "@/lib/data";

export default function VerifyCredentialPage({ params }: { params: { vcId: string } }) {
  const Icon = verificationRecord.icon;

  return (
    <main className="min-h-screen bg-navy px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white" href="/">
          <ArrowLeft className="h-4 w-4" />
          Back to AgentHire
        </Link>

        <section className="glass mt-8 overflow-hidden rounded-lg">
          <div className="relative border-b border-white/10 p-6 sm:p-8">
            <div className="absolute inset-0 grid-fade opacity-40" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
                  Public VC verification
                </p>
                <h1 className="mt-3 break-words text-3xl font-black tracking-normal sm:text-5xl">
                  {params.vcId}
                </h1>
                <p className="mt-3 text-slate-400">
                  This page verifies the credential envelope without exposing private subject data.
                </p>
              </div>
              <div className="flex h-24 w-24 items-center justify-center rounded-lg border border-verified/30 bg-verified/10 text-emerald-100 shadow-green-glow">
                <BadgeCheck className="h-12 w-12" />
              </div>
            </div>
          </div>

          <div className="grid gap-5 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-3">
              <Fact icon={ShieldCheck} label="Verification status" value={verificationRecord.status} />
              <Fact icon={Fingerprint} label="Issuer DID" value={verificationRecord.issuerDid} />
              <Fact icon={Icon} label="Credential type" value={verificationRecord.credentialType} />
              <Fact icon={CalendarClock} label="Issuance date" value={verificationRecord.issuanceDate} />
            </div>

            <div className="grid gap-5">
              <div className="rounded-md border border-verified/25 bg-verified/10 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-emerald-100">
                  <BadgeCheck className="h-4 w-4" />
                  Visible verified claims
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {verificationRecord.visibleClaims.map((claim) => (
                    <span
                      className="rounded-md border border-verified/25 bg-black/20 px-3 py-2 text-sm text-emerald-100"
                      key={claim}
                    >
                      {claim}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-md border border-withheld/25 bg-withheld/[0.08] p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-red-100">
                  <Lock className="h-4 w-4" />
                  Hidden private fields
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {verificationRecord.hiddenClaims.map((claim) => (
                    <span
                      className="inline-flex items-center gap-2 rounded-md border border-withheld/25 bg-black/20 px-3 py-2 text-sm text-red-100"
                      key={claim}
                    >
                      <Lock className="h-4 w-4 shrink-0" />
                      {claim}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Fact({
  icon: Icon,
  label,
  value
}: {
  icon: typeof ShieldCheck;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.055] p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        <Icon className="h-4 w-4 text-blue-200" />
        {label}
      </div>
      <p className="mt-2 break-words text-sm font-semibold text-slate-100">{value}</p>
    </div>
  );
}
