import { BadgeCheck, EyeOff, Lock } from "lucide-react";
import { credentialIcons, type Credential } from "@/lib/data";
import { cn } from "@/lib/utils";

type CredentialBadgeProps = {
  credential: Credential;
  compact?: boolean;
  selected?: boolean;
};

export function CredentialBadge({ credential, compact, selected }: CredentialBadgeProps) {
  const Icon = credentialIcons[credential.type];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-md border border-white/10 bg-white/[0.055] p-4 transition duration-200",
        selected && "border-verified/45 bg-verified/10 shadow-green-glow",
        credential.locked && "border-withheld/30 bg-withheld/[0.08]"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.08] text-blue-200",
            credential.locked && "text-red-200",
            selected && "text-emerald-200"
          )}
        >
          {credential.locked ? <Lock className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="break-words text-sm font-semibold text-white">{credential.title}</p>
            {credential.verified ? (
              <span className="inline-flex h-6 items-center gap-1 rounded-md border border-verified/25 bg-verified/10 px-2 text-[11px] font-semibold text-emerald-200">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-xs text-slate-400">{credential.issuer}</p>
          {!compact ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {credential.claims.slice(0, 3).map((claim) => (
                <span
                  className="rounded-md border border-white/10 bg-white/6 px-2 py-1 text-[11px] text-slate-300"
                  key={claim}
                >
                  {claim}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        {!credential.shared || credential.locked ? (
          <EyeOff className="mt-1 h-4 w-4 shrink-0 text-red-300" />
        ) : null}
      </div>
    </div>
  );
}
