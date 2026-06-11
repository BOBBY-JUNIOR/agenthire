"use client";

import { motion } from "framer-motion";
import { CalendarClock, CheckCircle2, CircleDashed, Send } from "lucide-react";
import { activityFeed, statusStyles } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap = {
  Pending: CircleDashed,
  Submitted: Send,
  Interview: CalendarClock
};

export function AgentFeed() {
  const doubled = [...activityFeed, ...activityFeed];

  return (
    <section className="glass rounded-lg p-5">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
            Agent Activity Feed
          </p>
          <h2 className="mt-1 text-2xl font-black text-white">Live application actions</h2>
        </div>
        <span className="inline-flex h-9 items-center gap-2 rounded-md border border-verified/25 bg-verified/10 px-3 text-xs font-bold text-emerald-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-verified" />
          Online
        </span>
      </div>

      <div className="relative mt-5 h-[520px] overflow-hidden rounded-lg border border-white/10 bg-black/20">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#071120] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#071120] to-transparent" />
        <motion.div
          animate={{ y: ["0%", "-50%"] }}
          className="grid gap-3 p-4"
          transition={{ duration: 18, ease: "linear", repeat: Infinity }}
        >
          {doubled.map((item, index) => {
            const Icon = iconMap[item.status];
            return (
              <div
                className="rounded-md border border-white/10 bg-white/[0.055] p-4"
                key={`${item.id}-${index}`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-electric/25 bg-electric/10 text-blue-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="break-words text-sm font-bold text-white">{item.title}</p>
                      <span
                        className={cn(
                          "inline-flex h-6 items-center rounded-md border px-2 text-[11px] font-bold",
                          statusStyles[item.status]
                        )}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{item.detail}</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                      <CheckCircle2 className="h-3.5 w-3.5 text-verified" />
                      {item.time} written to T3N audit trail
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
