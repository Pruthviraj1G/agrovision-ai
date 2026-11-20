import { createFileRoute, Link } from "@tanstack/react-router";
import { Panel, PanelHeader, PageHeader, Stat } from "@/components/Card";
import { LocalizedPage } from "@/lib/i18n";
import ndviFarm from "@/assets/ndvi-farm.jpg";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid,
} from "recharts";
import {
  Cloud, Sun, Wind, Droplets, Bug, Wheat, Sprout, ArrowUpRight,
  Mic, AlertTriangle, Thermometer,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — AgroVision AI" },
      { name: "description", content: "Live farm telemetry, AI insights, and crop health overview." },
    ],
  }),
  component: Dashboard,
});

const moisture = [
  { d: "Mon", v: 38 }, { d: "Tue", v: 42 }, { d: "Wed", v: 39 },
  { d: "Thu", v: 45 }, { d: "Fri", v: 48 }, { d: "Sat", v: 44 }, { d: "Sun", v: 47 },
];

const water = [
  { d: "W1", used: 1200, saved: 400 }, { d: "W2", used: 980, saved: 520 },
  { d: "W3", used: 1100, saved: 480 }, { d: "W4", used: 860, saved: 640 },
];

function Dashboard() {
  return (
    <LocalizedPage>
    <div className="space-y-8">
      <PageHeader
        eyebrow="नमस्ते राज • Plot #042 • Nashik"
        title="Good morning. Your fields look healthy today."
        description="14 sensors transmitting · 1 alert pending · Last sync 12s ago"
      >
        <button className="self-start flex items-center gap-2 px-5 py-3 rounded-full bg-foreground text-background text-sm font-bold">
          <Mic className="size-4" /> Ask AgroAI
        </button>
      </PageHeader>

      <div className="grid grid-cols-12 gap-6">
        {/* Hero NDVI */}
        <Panel className="col-span-12 lg:col-span-8 relative overflow-hidden p-0">
          <div className="absolute top-6 left-6 z-10 flex gap-2">
            <span className="px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold tracking-widest uppercase rounded-md">Live NDVI</span>
            <span className="px-3 py-1 bg-card/95 backdrop-blur text-foreground text-[10px] font-bold tracking-widest uppercase rounded-md">Plot #042</span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={ndviFarm}
              alt="NDVI satellite view of farm plots"
              width={1600}
              height={1024}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 h-0.5 bg-primary/40 blur-sm animate-scan" />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Central Sector</h2>
                <p className="text-muted-foreground text-sm">मध्य क्षेत्र • Wheat · 4.2 acres · Last scan 4m ago</p>
              </div>
              <div className="hidden sm:flex gap-6">
                <div className="text-right">
                  <p className="text-[10px] font-mono text-muted-foreground uppercase">Soil Health</p>
                  <p className="text-xl font-bold text-primary">94%</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-mono text-muted-foreground uppercase">NDVI</p>
                  <p className="text-xl font-bold text-info">0.84</p>
                </div>
              </div>
            </div>
          </div>
        </Panel>

        {/* Vital metrics */}
        <aside className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-4">
          <Stat label="Soil Moisture" value="24.8" unit="%" tone="info" progress={75} />
          <Stat label="Air Temp" value="32" unit="°C" tone="accent" hint="↑ Heat warning" />
          <div className="col-span-2 bg-foreground text-background p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <h3 className="font-bold">कृषि AI Assistant</h3>
              <div className="size-2 rounded-full bg-primary animate-pulse" />
            </div>
            <p className="opacity-70 text-sm mt-4 leading-relaxed">
              "Pest activity rising in Plot B. Apply organic neem spray before 6:00 PM for best coverage."
            </p>
            <button className="mt-6 w-full py-3 bg-background/10 hover:bg-background/20 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
              View Analysis <ArrowUpRight className="size-3.5" />
            </button>
          </div>
        </aside>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-12 gap-6">
        <Panel className="col-span-12 lg:col-span-7">
          <PanelHeader
            hi="मिट्टी की नमी"
            title="Soil moisture trend"
            subtitle="Past 7 days · Optimal band 35–55%"
          />
          <div className="px-3 pb-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moisture}>
                <defs>
                  <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.52 0.14 148)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.52 0.14 148)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.18 0.03 145 / 0.06)" />
                <XAxis dataKey="d" stroke="oklch(0.5 0.02 145)" fontSize={11} />
                <YAxis stroke="oklch(0.5 0.02 145)" fontSize={11} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.18 0.03 145 / 0.1)" }} />
                <Area type="monotone" dataKey="v" stroke="oklch(0.52 0.14 148)" strokeWidth={2.5} fill="url(#mg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-5">
          <PanelHeader hi="जल उपयोग" title="Water usage vs saved" subtitle="Liters · last 4 weeks" />
          <div className="px-3 pb-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={water}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.18 0.03 145 / 0.06)" />
                <XAxis dataKey="d" stroke="oklch(0.5 0.02 145)" fontSize={11} />
                <YAxis stroke="oklch(0.5 0.02 145)" fontSize={11} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.18 0.03 145 / 0.1)" }} />
                <Bar dataKey="used" fill="oklch(0.6 0.14 235)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="saved" fill="oklch(0.52 0.14 148)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      {/* Insight grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Weather */}
        <Panel className="col-span-12 md:col-span-6 lg:col-span-4 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">मौसम</p>
              <h3 className="text-lg font-bold mt-1">5-day forecast</h3>
            </div>
            <Sun className="size-7 text-warn" />
          </div>
          <div className="mt-5 grid grid-cols-5 gap-2 text-center">
            {[
              { d: "Today", t: 32, i: Sun },
              { d: "Tue", t: 31, i: Sun },
              { d: "Wed", t: 28, i: Cloud },
              { d: "Thu", t: 26, i: Cloud },
              { d: "Fri", t: 30, i: Sun },
            ].map(({ d, t, i: Icon }) => (
              <div key={d} className="rounded-xl bg-secondary p-3">
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{d}</div>
                <Icon className="size-5 mx-auto my-2 text-foreground/70" />
                <div className="text-sm font-bold">{t}°</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-border text-xs">
            <div className="flex items-center gap-2"><Wind className="size-3.5 text-muted-foreground" />12 km/h</div>
            <div className="flex items-center gap-2"><Droplets className="size-3.5 text-muted-foreground" />42%</div>
            <div className="flex items-center gap-2"><Thermometer className="size-3.5 text-muted-foreground" />Feels 34°</div>
          </div>
        </Panel>

        {/* Yield */}
        <Panel className="col-span-12 md:col-span-6 lg:col-span-4 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">पैदावार पूर्वानुमान</p>
              <h3 className="text-lg font-bold mt-1">AI yield prediction</h3>
            </div>
            <Wheat className="size-7 text-primary" />
          </div>
          <div className="mt-6 flex items-end gap-2">
            <span className="text-5xl font-extrabold tracking-tighter">8.2</span>
            <span className="text-muted-foreground pb-1">tons / acre</span>
          </div>
          <p className="text-sm text-primary font-bold mt-2">+12% vs last season</p>
          <div className="mt-5 pt-5 border-t border-border space-y-2 text-xs">
            <div className="flex justify-between"><span className="text-muted-foreground">Harvest window</span><span className="font-semibold">Oct 12 – 18</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Confidence</span><span className="font-semibold">93%</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Crop</span><span className="font-semibold">Wheat HD-2967</span></div>
          </div>
        </Panel>

        {/* Pest alerts */}
        <Panel className="col-span-12 lg:col-span-4 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">कीट अलर्ट</p>
              <h3 className="text-lg font-bold mt-1">Pest detection</h3>
            </div>
            <Bug className="size-7 text-accent" />
          </div>
          <div className="mt-5 space-y-3">
            {[
              { p: "Plot B · East", t: "Aphid cluster", lvl: "High", tone: "destructive" },
              { p: "Plot C · North", t: "Leaf rust trace", lvl: "Medium", tone: "warn" },
              { p: "Plot A · South", t: "All clear", lvl: "Healthy", tone: "primary" },
            ].map((a) => (
              <div key={a.p} className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                <AlertTriangle className={`size-4 text-${a.tone}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{a.t}</div>
                  <div className="text-[11px] text-muted-foreground">{a.p}</div>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest text-${a.tone}`}>{a.lvl}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Activity summary */}
      <Panel>
        <PanelHeader
          hi="गतिविधि सारांश"
          title="Today's farm activity"
          action={
            <Link to="/yield" className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1">
              Full report <ArrowUpRight className="size-3.5" />
            </Link>
          }
        />
        <div className="px-6 pb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { l: "Irrigation cycles", v: "3", h: "Auto-triggered" },
            { l: "Fertilizer applied", v: "42 kg", h: "Urea · Plot B" },
            { l: "Drone scans", v: "2", h: "NDVI complete" },
            { l: "Water saved", v: "640 L", h: "vs baseline" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl bg-secondary p-4">
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{s.l}</div>
              <div className="text-2xl font-extrabold mt-2">{s.v}</div>
              <div className="text-[11px] text-muted-foreground mt-1">{s.h}</div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Future tech */}
      <Panel className="p-6 lg:p-8 bg-foreground text-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.72 0.18 145) 0%, transparent 40%), radial-gradient(circle at 80% 70%, oklch(0.66 0.19 42) 0%, transparent 40%)",
        }} />
        <div className="relative grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <p className="text-[10px] font-mono opacity-60 uppercase tracking-[0.25em]">Coming next</p>
            <h3 className="text-2xl md:text-3xl font-extrabold mt-2 tracking-tight">
              Autonomous tractors, robot pickers, blockchain crop traceability.
            </h3>
            <p className="opacity-70 mt-3 max-w-xl">
              We're piloting digital-twin simulations and end-to-end supply chain tracking with select farms. Join the waitlist.
            </p>
          </div>
          <div className="flex md:justify-end">
            <button className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm flex items-center gap-2">
              <Sprout className="size-4" /> Join pilot program
            </button>
          </div>
        </div>
      </Panel>
    </div>
    </LocalizedPage>
  );
}
