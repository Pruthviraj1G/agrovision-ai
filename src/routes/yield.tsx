import { createFileRoute } from "@tanstack/react-router";
import { Panel, PanelHeader, PageHeader, Stat } from "@/components/Card";
import { LocalizedPage } from "@/lib/i18n";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip, Legend } from "recharts";
import { Wheat, Calendar, Droplets, Sparkles } from "lucide-react";

export const Route = createFileRoute("/yield")({
  head: () => ({
    meta: [
      { title: "Yield Forecast — AgroVision" },
      { name: "description", content: "AI yield prediction, water needs, harvest timing, and disease probability." },
    ],
  }),
  component: Yield,
});

const series = [
  { w: "W-6", actual: 4.8, predicted: 4.8 },
  { w: "W-5", actual: 5.2, predicted: 5.3 },
  { w: "W-4", actual: 5.9, predicted: 5.8 },
  { w: "W-3", actual: 6.4, predicted: 6.5 },
  { w: "W-2", actual: 6.9, predicted: 7.1 },
  { w: "W-1", actual: 7.4, predicted: 7.6 },
  { w: "W0", actual: 7.8, predicted: 8.0 },
  { w: "W+1", predicted: 8.2 },
  { w: "W+2", predicted: 8.4 },
];

function Yield() {
  return (
    <LocalizedPage>
    <div className="space-y-8">
      <PageHeader
        eyebrow="पैदावार पूर्वानुमान"
        title="Forecast every kilo before harvest."
        description="A learning model trained on weather, soil, and 1.2M acre-seasons of Indian field data."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Predicted yield" value="8.2" unit="t/ac" tone="primary" hint="+12% vs last season" />
        <Stat label="Water need (wk)" value="14.8" unit="kL" tone="info" hint="Across 4 plots" />
        <Stat label="Harvest window" value="Oct 12" tone="accent" hint="6-day window" />
        <Stat label="Disease risk" value="Low" tone="primary" hint="Confidence 93%" />
      </div>

      <Panel>
        <PanelHeader hi="अनुमान बनाम वास्तविक" title="Predicted vs actual yield" subtitle="Tons per acre · last 6 weeks → next 2 weeks" />
        <div className="px-3 pb-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.18 0.03 145 / 0.06)" />
              <XAxis dataKey="w" stroke="oklch(0.5 0.02 145)" fontSize={11} />
              <YAxis stroke="oklch(0.5 0.02 145)" fontSize={11} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.18 0.03 145 / 0.1)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="actual" stroke="oklch(0.52 0.14 148)" strokeWidth={3} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="predicted" stroke="oklch(0.66 0.19 42)" strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <div className="grid grid-cols-12 gap-6">
        <Panel className="col-span-12 lg:col-span-6 p-6">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-primary">
            <Sparkles className="size-3.5" /> AI recommendations
          </div>
          <h3 className="text-xl font-extrabold mt-2">Optimization plan</h3>
          <div className="mt-5 space-y-4">
            {[
              { i: Droplets, t: "Increase irrigation 8% in Plot C", d: "Soil moisture trending below optimal band" },
              { i: Wheat, t: "Apply 12 kg DAP to Plot A", d: "Phosphorus uptake will boost yield by ~6%" },
              { i: Calendar, t: "Schedule harvest for Oct 14", d: "Optimal grain moisture at 14.2%" },
            ].map((r) => (
              <div key={r.t} className="flex gap-4 p-4 rounded-2xl bg-secondary">
                <div className="size-10 rounded-xl bg-primary/10 grid place-items-center shrink-0">
                  <r.i className="size-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold">{r.t}</div>
                  <div className="text-xs text-muted-foreground mt-1">{r.d}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-6 p-6 bg-foreground text-background">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] opacity-60">Season summary</div>
          <h3 className="text-3xl font-extrabold tracking-tight mt-2">A strong rabi ahead.</h3>
          <p className="opacity-70 mt-3">Combined output projection across all 4 plots:</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-background/10">
              <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Total yield</div>
              <div className="text-3xl font-extrabold mt-1">34.4 t</div>
            </div>
            <div className="p-4 rounded-2xl bg-background/10">
              <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Est. revenue</div>
              <div className="text-3xl font-extrabold mt-1">₹6.2 L</div>
            </div>
            <div className="p-4 rounded-2xl bg-background/10">
              <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Water saved</div>
              <div className="text-3xl font-extrabold mt-1 text-primary">42%</div>
            </div>
            <div className="p-4 rounded-2xl bg-background/10">
              <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Fertilizer cut</div>
              <div className="text-3xl font-extrabold mt-1 text-primary">18%</div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
    </LocalizedPage>
  );
}
