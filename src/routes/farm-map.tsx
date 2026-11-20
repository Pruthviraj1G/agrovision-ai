import { createFileRoute } from "@tanstack/react-router";
import { Panel, PanelHeader, PageHeader, Stat } from "@/components/Card";
import { LocalizedPage } from "@/lib/i18n";
import ndviFarm from "@/assets/ndvi-farm.jpg";
import { Pencil, Ruler, MapPin, Layers } from "lucide-react";

export const Route = createFileRoute("/farm-map")({
  head: () => ({
    meta: [
      { title: "Farm Map — AgroVision" },
      { name: "description", content: "GPS field tracking, area measurement, soil zones." },
    ],
  }),
  component: FarmMap,
});

const ZONES = [
  { id: "A", crop: "Wheat HD-2967", area: "1.4 acres", soil: "Loam · pH 6.8", color: "bg-primary" },
  { id: "B", crop: "Tomato Hybrid", area: "0.6 acres", soil: "Clay · pH 6.2", color: "bg-accent" },
  { id: "C", crop: "Cotton Bt", area: "1.5 acres", soil: "Sandy loam · pH 7.1", color: "bg-info" },
  { id: "D", crop: "Maize", area: "0.7 acres", soil: "Silty clay · pH 6.5", color: "bg-warn" },
];

function FarmMap() {
  return (
    <LocalizedPage>
    <div className="space-y-8">
      <PageHeader
        eyebrow="खेत नक्शा · GPS"
        title="Your farm, mapped to the meter."
        description="Draw boundaries, mark soil zones, and measure plots with GPS precision."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Total area" value="4.2" unit="acres" tone="primary" />
        <Stat label="Active plots" value="4" tone="info" hint="A, B, C, D" />
        <Stat label="Soil zones" value="3" tone="muted" hint="Loam · Clay · Sandy" />
        <Stat label="Boundary length" value="612" unit="m" tone="muted" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Panel className="col-span-12 lg:col-span-8 relative overflow-hidden p-0">
          <div className="absolute top-6 left-6 z-10 flex gap-2">
            <span className="px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold tracking-widest uppercase rounded-md">Boundary mode</span>
            <span className="px-3 py-1 bg-card/95 backdrop-blur text-foreground text-[10px] font-bold tracking-widest uppercase rounded-md">Sat · Hybrid</span>
          </div>
          <div className="absolute top-6 right-6 z-10 flex flex-col gap-2">
            {[Pencil, Ruler, MapPin, Layers].map((Icon, i) => (
              <button key={i} className="size-10 rounded-full bg-card/95 backdrop-blur ring-1 ring-border grid place-items-center hover:bg-card">
                <Icon className="size-4" />
              </button>
            ))}
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <img src={ndviFarm} alt="Farm GPS map" loading="lazy" width={1600} height={1024} className="w-full h-full object-cover" />
            {/* SVG boundary overlay */}
            <svg viewBox="0 0 100 60" className="absolute inset-0 w-full h-full pointer-events-none">
              <polygon points="15,12 70,8 78,30 60,52 18,48" fill="oklch(0.52 0.14 148 / 0.12)" stroke="oklch(0.52 0.14 148)" strokeWidth="0.4" strokeDasharray="1.2,0.8" />
              <polygon points="35,18 60,15 58,32 38,34" fill="oklch(0.66 0.19 42 / 0.18)" stroke="oklch(0.66 0.19 42)" strokeWidth="0.3" />
            </svg>
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-4">
          <PanelHeader hi="क्षेत्र" title="Plot zones" />
          <div className="px-6 pb-6 space-y-3">
            {ZONES.map((z) => (
              <div key={z.id} className="flex items-center gap-4 p-4 rounded-2xl bg-secondary">
                <div className={`size-10 rounded-xl ${z.color} text-background grid place-items-center font-extrabold`}>
                  {z.id}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold truncate">{z.crop}</div>
                  <div className="text-[11px] text-muted-foreground">{z.area} · {z.soil}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
    </LocalizedPage>
  );
}
