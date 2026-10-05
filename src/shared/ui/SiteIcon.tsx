import type { ReactNode } from "react";

export type SiteIconName =
  | "building"
  | "shield-check"
  | "users"
  | "target";

const iconShapes: Record<SiteIconName, ReactNode> = {
  building: <><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" /><path d="M9 11h.01M15 11h.01" /></>,
  "shield-check": <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
};

export function SiteIcon({ name, size = 18, className }: { name: SiteIconName; size?: number; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{iconShapes[name]}</svg>;
}