import { createFileRoute } from "@tanstack/react-router";
import { Panel, PageHeader } from "@/components/Card";
import { LocalizedPage } from "@/lib/i18n";
import { Star, MapPin, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "Marketplace — AgroVision" },
      { name: "description", content: "Sell crops, buy seeds and fertilizers, rent machinery." },
    ],
  }),
  component: Marketplace,
});

const TABS = ["Sell crops", "Buy inputs", "Rent machinery", "Market prices"];

const PRICES = [
  { c: "Wheat", p: "₹2,425/q", trend: "+1.8%", tone: "primary" },
  { c: "Cotton", p: "₹7,200/q", trend: "+2.4%", tone: "primary" },
  { c: "Soybean", p: "₹4,850/q", trend: "−0.8%", tone: "destructive" },
  { c: "Tomato", p: "₹28/kg", trend: "+5.6%", tone: "primary" },
  { c: "Maize", p: "₹2,090/q", trend: "−1.2%", tone: "destructive" },
  { c: "Rice", p: "₹3,180/q", trend: "+0.4%", tone: "primary" },
];

const LISTINGS = [
  { t: "DJI Agras T30 — daily rental", v: "₹3,500/day", loc: "Nashik · 8 km", r: 4.8, tag: "Drone" },
  { t: "Mahindra Tractor 575 DI", v: "₹1,200/day", loc: "Pune · 22 km", r: 4.6, tag: "Machinery" },
  { t: "Pioneer Maize seeds — 5 kg", v: "₹1,250", loc: "Nashik · Verified", r: 4.9, tag: "Seeds" },
  { t: "Organic Vermi-compost", v: "₹18/kg · min 50 kg", loc: "Aurangabad", r: 4.7, tag: "Fertilizer" },
];

function Marketplace() {
  return (
    <LocalizedPage>
    <div className="space-y-8">
      <PageHeader
        eyebrow="बाज़ार · Marketplace"
        title="Sell direct. Buy smart. Skip the middleman."
        description="Live mandi rates, verified buyers and sellers, and machinery rentals across India."
      />

      <div className="flex flex-wrap gap-2">
        {TABS.map((t, i) => (
          <button
            key={t}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${
              i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/70 hover:text-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <Panel className="p-6">
        <h3 className="text-lg font-extrabold mb-4">Today's mandi rates</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {PRICES.map((p) => (
            <div key={p.c} className="rounded-2xl bg-secondary p-4">
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{p.c}</div>
              <div className="font-extrabold text-lg mt-1">{p.p}</div>
              <div className={`text-[11px] font-bold mt-1 text-${p.tone}`}>{p.trend}</div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LISTINGS.map((l) => (
          <Panel key={l.t} className="p-6 group hover:ring-primary/40 transition-all cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase rounded-md">{l.tag}</span>
              <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </div>
            <h4 className="text-lg font-extrabold tracking-tight">{l.t}</h4>
            <div className="text-2xl font-extrabold text-primary mt-2">{l.v}</div>
            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5"><MapPin className="size-3.5" /> {l.loc}</div>
              <div className="flex items-center gap-1.5"><Star className="size-3.5 fill-warn text-warn" /> {l.r}</div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
    </LocalizedPage>
  );
}
