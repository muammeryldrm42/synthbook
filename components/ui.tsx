import React from "react";
export function cx(...classes: Array<string | false | undefined | null>) { return classes.filter(Boolean).join(" "); }
export function Container({ children }: { children: React.ReactNode }) { return <div className="mx-auto w-full max-w-6xl px-4">{children}</div>; }
export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("rounded-2xl border border-zinc-800 bg-zinc-900/50 shadow-soft", className)}>{children}</div>;
}
export function Pill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs text-zinc-300">{children}</span>;
}
