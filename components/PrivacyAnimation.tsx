"use client";

import { motion } from "framer-motion";
import { EyeOff, FileCheck2, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

type PrivacyAnimationProps = {
  compact?: boolean;
};

const cvRows = [
  { label: "Full legal name", private: true },
  { label: "BSc Computer Science", private: false },
  { label: "Home address", private: true },
  { label: "4 years frontend engineering", private: false },
  { label: "Passport number", private: true }
];

export function PrivacyAnimation({ compact }: PrivacyAnimationProps) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#06111f]/90 p-4 shadow-glow">
      <div className="absolute inset-0 grid-fade opacity-50" />
      <motion.div
        animate={{ opacity: [0.28, 0.75, 0.28], scale: [0.98, 1.02, 0.98] }}
        className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/[0.15] blur-3xl"
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-md border border-white/10 bg-white/[0.055] p-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-100">
            <FileCheck2 className="h-4 w-4 text-blue-200" />
            Candidate vault
          </div>
          <div className="grid gap-2">
            {cvRows.map((row, index) => (
              <div
                className="relative h-10 overflow-hidden rounded-md border border-white/10 bg-white/[0.07] px-3 py-2"
                key={row.label}
              >
                <span className="text-sm text-slate-200">{row.label}</span>
                {row.private ? (
                  <motion.span
                    animate={{ opacity: [0, 1, 1], scaleX: [0, 1, 1] }}
                    className="absolute inset-y-2 left-3 right-3 origin-left rounded bg-slate-950"
                    transition={{
                      delay: 0.35 + index * 0.28,
                      duration: 2.4,
                      repeat: Infinity,
                      repeatDelay: 1.8
                    }}
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-h-40 items-center justify-center px-2">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.85, 0.35] }}
              className="absolute inset-0 rounded-full border border-electric/40"
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              animate={{ rotate: [0, 6, -6, 0] }}
              className="flex h-20 w-20 items-center justify-center rounded-full border border-electric/40 bg-electric/20 text-blue-100 shadow-glow"
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <ShieldCheck className="h-9 w-9" />
            </motion.div>
          </div>
        </div>

        <div className="rounded-md border border-white/10 bg-white/[0.055] p-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-100">
            <ShieldCheck className="h-4 w-4 text-emerald-200" />
            Employer view
          </div>
          <div className="grid gap-2">
            <VisibleClaim label="Degree verified" />
            <HiddenClaim label="Full name" />
            <VisibleClaim label="4 years experience" />
            <HiddenClaim label="Address" />
            <HiddenClaim label="ID number" />
          </div>
        </div>
      </div>

      {!compact ? (
        <div className="relative mt-4 flex flex-col gap-3 rounded-md border border-electric/25 bg-electric/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black text-white">Your agent is applying.</p>
            <p className="mt-1 text-sm text-blue-100">Your identity is protected.</p>
          </div>
          <Button size="sm" variant="secondary">
            <EyeOff className="h-4 w-4" />
            Preview disclosure
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function VisibleClaim({ label }: { label: string }) {
  return (
    <div className="flex h-10 items-center gap-2 rounded-md border border-verified/25 bg-verified/10 px-3 text-sm font-semibold text-emerald-100">
      <ShieldCheck className="h-4 w-4 shrink-0" />
      <span className="min-w-0 truncate">{label}</span>
    </div>
  );
}

function HiddenClaim({ label }: { label: string }) {
  return (
    <div className="flex h-10 items-center gap-2 rounded-md border border-withheld/30 bg-withheld/10 px-3 text-sm font-semibold text-red-100">
      <Lock className="h-4 w-4 shrink-0" />
      <span className="min-w-0 truncate">{label}</span>
      <span className="ml-auto h-2 w-20 rounded bg-slate-950" />
    </div>
  );
}
