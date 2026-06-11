"use client";

import { useMemo, useState } from "react";
import { Plus, ShieldCheck, ToggleLeft, ToggleRight } from "lucide-react";
import { candidateProfile, credentials as initialCredentials } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { CredentialBadge } from "@/components/CredentialBadge";

export function VaultPanel() {
  const [shared, setShared] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(initialCredentials.map((credential) => [credential.id, credential.shared]))
  );

  const exposedCount = useMemo(
    () =>
      initialCredentials.filter((credential) => shared[credential.id] && !credential.locked)
        .length,
    [shared]
  );

  return (
    <section className="glass rounded-lg p-5">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-md border border-electric/[0.35] bg-electric/[0.15] text-lg font-black text-blue-100 shadow-glow">
            {candidateProfile.photo}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
              Your T3N Vault
            </p>
            <h2 className="mt-1 text-2xl font-black text-white">{candidateProfile.name}</h2>
            <p className="mt-1 break-all text-xs text-slate-400">{candidateProfile.did}</p>
          </div>
        </div>
        <div className="rounded-md border border-verified/25 bg-verified/10 px-3 py-2 text-sm font-semibold text-emerald-100">
          {exposedCount} shareable VCs
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {initialCredentials.map((credential) => (
          <div className="rounded-lg border border-white/[0.08] bg-black/10 p-3" key={credential.id}>
            <CredentialBadge credential={{ ...credential, shared: shared[credential.id] }} />
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-400">
                Share with employers
              </span>
              <button
                aria-label={`Toggle sharing for ${credential.title}`}
                className="inline-flex h-9 min-w-28 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.07] px-3 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.12] disabled:cursor-not-allowed disabled:opacity-50"
                disabled={credential.locked}
                onClick={() =>
                  setShared((current) => ({
                    ...current,
                    [credential.id]: !current[credential.id]
                  }))
                }
                type="button"
              >
                {shared[credential.id] && !credential.locked ? (
                  <>
                    <ToggleRight className="h-4 w-4 text-emerald-300" />
                    On
                  </>
                ) : (
                  <>
                    <ToggleLeft className="h-4 w-4 text-red-300" />
                    Off
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Button className="w-full" variant="secondary">
          <Plus className="h-4 w-4" />
          Add Credential
        </Button>
        <Button className="w-full" variant="success">
          <ShieldCheck className="h-4 w-4" />
          Sync Vault
        </Button>
      </div>
    </section>
  );
}
