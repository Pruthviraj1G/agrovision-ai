import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("bg-card rounded-3xl ring-1 ring-border", className)}>
      {children}
    </div>
  );
}

export function PanelHeader({
  title,
  subtitle,
  hi,
  action,
}: {
  title: string;
  subtitle?: string;
  hi?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 p-6 pb-4">
      <div>
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
          {hi ?? "Module"}
        </div>
        <h2 className="text-xl font-extrabold tracking-tight">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
      <div>
        <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-primary mb-2">{eyebrow}</div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance">{title}</h1>
        {description && <p className="text-muted-foreground mt-2 max-w-2xl text-pretty">{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function Stat({
  label,
  value,
  unit,
  hint,
  tone = "primary",
  progress,
}: {
  label: string;
  value: string | number;
  unit?: string;
  hint?: string;
  tone?: "primary" | "info" | "accent" | "warn" | "muted";
  progress?: number;
}) {
  const toneCls: Record<string, string> = {
    primary: "text-primary",
    info: "text-info",
    accent: "text-accent",
    warn: "text-warn",
    muted: "text-foreground",
  };
  const barCls: Record<string, string> = {
    primary: "bg-primary",
    info: "bg-info",
    accent: "bg-accent",
    warn: "bg-warn",
    muted: "bg-foreground/40",
  };
  return (
    <div className="bg-card p-5 rounded-2xl ring-1 ring-border">
      <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{label}</p>
      <div className="flex items-baseline gap-1 mt-3">
        <span className={cn("text-4xl font-extrabold tracking-tighter", toneCls[tone])}>{value}</span>
        {unit && <span className="text-muted-foreground text-sm font-medium">{unit}</span>}
      </div>
      {progress !== undefined ? (
        <div className="w-full h-1 bg-foreground/5 mt-4 rounded-full overflow-hidden">
          <div className={cn("h-full rounded-full transition-all", barCls[tone])} style={{ width: `${progress}%` }} />
        </div>
      ) : hint ? (
        <p className="text-[11px] text-muted-foreground font-medium mt-3">{hint}</p>
      ) : null}
    </div>
  );
}
