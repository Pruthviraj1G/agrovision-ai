import { createFileRoute } from "@tanstack/react-router";
import { Panel, PageHeader } from "@/components/Card";
import { LocalizedPage } from "@/lib/i18n";
import { PlayCircle, FileText, Award, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/learning")({
  head: () => ({
    meta: [
      { title: "Learning & Schemes — AgroVision" },
      { name: "description", content: "PM-KISAN, government subsidies, and smart farming tutorials." },
    ],
  }),
  component: Learning,
});

const SCHEMES = [
  { n: "PM-KISAN", d: "₹6,000/year direct income support to landholding farmers.", tag: "Active", tone: "primary" },
  { n: "PMFBY Crop Insurance", d: "Affordable insurance against crop loss, weather and pest risks.", tag: "Open", tone: "info" },
  { n: "Drone procurement subsidy", d: "Up to 50% subsidy on agri-drone purchase via SMAM.", tag: "New", tone: "accent" },
  { n: "Soil Health Card", d: "Free soil testing and customised nutrient recommendations.", tag: "Active", tone: "primary" },
];

const VIDEOS = [
  { t: "Drip irrigation 101", d: "12 min · Hindi" },
  { t: "Identifying tomato blight early", d: "8 min · Marathi" },
  { t: "Calculating fertilizer doses", d: "15 min · Hindi" },
  { t: "Using NDVI to spot crop stress", d: "10 min · English" },
];

function Learning() {
  return (
    <LocalizedPage>
    <div className="space-y-8">
      <PageHeader
        eyebrow="शिक्षा व सरकारी योजना"
        title="Learn modern farming. Claim every scheme."
        description="Curated tutorials in your language and a live tracker for every government benefit you qualify for."
      />

      <Panel>
        <div className="p-6 flex items-end justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">सरकारी योजनाएँ</div>
            <h2 className="text-xl font-extrabold mt-1">Government schemes</h2>
          </div>
          <Award className="size-6 text-primary" />
        </div>
        <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {SCHEMES.map((s) => (
            <div key={s.n} className="rounded-2xl bg-secondary p-5 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-extrabold tracking-tight">{s.n}</h3>
                <span className={`px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase rounded-md text-${s.tone} bg-${s.tone}/10`}>
                  {s.tag}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-2 flex-1">{s.d}</p>
              <button className="mt-4 self-start text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
                Apply now <ArrowUpRight className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <div className="p-6 flex items-end justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">वीडियो ट्यूटोरियल</div>
            <h2 className="text-xl font-extrabold mt-1">Video tutorials</h2>
          </div>
          <FileText className="size-6 text-info" />
        </div>
        <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {VIDEOS.map((v) => (
            <div key={v.t} className="rounded-2xl bg-secondary overflow-hidden cursor-pointer group">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-info/20 grid place-items-center relative">
                <PlayCircle className="size-10 text-foreground/80 group-hover:scale-110 transition-transform" />
              </div>
              <div className="p-4">
                <div className="font-bold leading-tight">{v.t}</div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mt-2">{v.d}</div>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
    </LocalizedPage>
  );
}
