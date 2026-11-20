import { createFileRoute } from "@tanstack/react-router";
import { Panel, PanelHeader, PageHeader, Stat } from "@/components/Card";
import { LocalizedPage } from "@/lib/i18n";
import { Droplets, Power, Plus, Minus, Waves } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip } from "recharts";

export const Route = createFileRoute("/irrigation")({
  head: () => ({
    meta: [
      { title: "Smart Irrigation — AgroVision" },
      { name: "description", content: "IoT-driven irrigation control with live moisture sensing." },
    ],
  }),
  component: Irrigation,
});

const live = Array.from({ length: 24 }, (_, i) => ({
  h: `${i}h`,
  m: 30 + Math.round(Math.sin(i / 3) * 8 + Math.random() * 6),
}));

const ZONES = [
  { z: "Zone A · Wheat", m: 68, status: "Optimum", tone: "primary" as const },
  { z: "Zone B · Tomato", m: 41, status: "Low", tone: "warn" as const },
  { z: "Zone C · Cotton", m: 22, status: "Critical", tone: "destructive" as const },
  { z: "Zone D · Maize", m: 55, status: "Good", tone: "info" as const },
];

function Irrigation() {
  return (
    <LocalizedPage>
    <div className="space-y-8">
      <PageHeader
        eyebrow="स्मार्ट सिंचाई"
        title="Water exactly when the soil asks."
        description="Live readings from 14 soil sensors auto-trigger irrigation only when needed. Save up to 40% water."
      >
        <button className="self-start flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-bold">
          <Power className="size-4" /> Activate pump
        </button>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Tank level" value="62" unit="%" tone="info" progress={62} />
        <Stat label="Flow rate" value="14.2" unit="L/min" tone="primary" hint="Pump 1 active" />
        <Stat label="Water saved (mo)" value="2.4k" unit="L" tone="primary" hint="vs. timer baseline" />
        <Stat label="Threshold" value="35" unit="%" tone="muted" hint="Auto-trigger below" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Panel className="col-span-12 lg:col-span-8">
          <PanelHeader hi="लाइव सेंसर" title="Soil moisture · 24h" subtitle="Plot-wide rolling average" />
          <div className="px-3 pb-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={live}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.18 0.03 145 / 0.06)" />
                <XAxis dataKey="h" stroke="oklch(0.5 0.02 145)" fontSize={11} />
                <YAxis stroke="oklch(0.5 0.02 145)" fontSize={11} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.18 0.03 145 / 0.1)" }} />
                <Line type="monotone" dataKey="m" stroke="oklch(0.6 0.14 235)" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-4 p-6">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">सीमा निर्धारित करें</div>
          <h3 className="text-xl font-extrabold mt-1">Moisture threshold</h3>
          <div className="mt-8 flex items-center justify-center gap-4">
            <button className="size-10 rounded-full bg-secondary grid place-items-center hover:bg-foreground/10">
              <Minus className="size-4" />
            </button>
            <div className="text-center">
              <div className="text-6xl font-extrabold tracking-tighter text-info">35</div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-1">% — auto trigger</div>
            </div>
            <button className="size-10 rounded-full bg-secondary grid place-items-center hover:bg-foreground/10">
              <Plus className="size-4" />
            </button>
          </div>
          <div className="mt-8 p-4 rounded-2xl bg-warn/10 text-warn-foreground border border-warn/30 flex gap-3">
            <Waves className="size-4 mt-0.5 text-warn" />
            <p className="text-xs">Zone C dropped below threshold. Auto-irrigation will start in <strong>4 min</strong>.</p>
          </div>
        </Panel>
      </div>

      <Panel>
        <PanelHeader hi="क्षेत्र निगरानी" title="Zone status" />
        <div className="px-6 pb-6 space-y-3">
          {ZONES.map((z) => (
            <div key={z.z} className="flex items-center gap-4 p-4 rounded-2xl bg-secondary">
              <Droplets className={`size-5 text-${z.tone}`} />
              <div className="flex-1 min-w-0">
                <div className="font-bold truncate">{z.z}</div>
                <div className="mt-2 h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                  <div className={`h-full bg-${z.tone}`} style={{ width: `${z.m}%` }} />
                </div>
              </div>
              <div className="text-right shrink-0 w-28">
                <div className={`text-lg font-extrabold text-${z.tone}`}>{z.m}%</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{z.status}</div>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
    </LocalizedPage>
  );
}
