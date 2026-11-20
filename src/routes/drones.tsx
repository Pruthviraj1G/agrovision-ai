import { createFileRoute } from "@tanstack/react-router";
import { Panel, PanelHeader, PageHeader, Stat } from "@/components/Card";
import { LocalizedPage } from "@/lib/i18n";
import ndviFarm from "@/assets/ndvi-farm.jpg";
import { Battery, MapPin, Plane, Play, SprayCan } from "lucide-react";

export const Route = createFileRoute("/drones")({
  head: () => ({
    meta: [
      { title: "Drone Operations — AgroVision" },
      { name: "description", content: "Aerial NDVI scanning, precision spraying, and route planning." },
    ],
  }),
  component: Drones,
});

function Drones() {
  return (
    <LocalizedPage>
    <div className="space-y-8">
      <PageHeader
        eyebrow="ड्रोन निगरानी"
        title="Eyes in the sky for every acre."
        description="Plan flight paths, capture NDVI, and dispatch precision sprays from one console."
      >
        <button className="self-start flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-bold">
          <Play className="size-4" /> Launch mission
        </button>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Drone battery" value="84" unit="%" tone="primary" progress={84} />
        <Stat label="Altitude" value="15" unit="m" tone="info" hint="AGL · stable" />
        <Stat label="Coverage" value="3.2" unit="acres" tone="muted" hint="of 4.2 acres" />
        <Stat label="Stress zones" value="2" tone="accent" hint="AI flagged" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <Panel className="col-span-12 lg:col-span-8 relative overflow-hidden p-0">
          <div className="absolute top-6 left-6 z-10 flex gap-2">
            <span className="px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold tracking-widest uppercase rounded-md flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-background animate-pulse" /> Live feed
            </span>
            <span className="px-3 py-1 bg-card/95 backdrop-blur text-foreground text-[10px] font-bold tracking-widest uppercase rounded-md">NDVI overlay</span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <img src={ndviFarm} alt="Drone NDVI feed" loading="lazy" width={1600} height={1024} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 h-0.5 bg-primary/40 blur-sm animate-scan" />

            {/* Stress markers */}
            {[
              { l: "30%", t: "40%" },
              { l: "65%", t: "55%" },
            ].map((p) => (
              <div key={p.l} className="absolute" style={{ left: p.l, top: p.t }}>
                <div className="size-6 rounded-full bg-accent/40 animate-pulse-ring" />
                <div className="absolute inset-0 m-auto size-3 rounded-full bg-accent border-2 border-background" />
              </div>
            ))}

            <div className="absolute bottom-6 right-6 p-4 bg-foreground/85 backdrop-blur-md text-background rounded-2xl text-xs grid grid-cols-3 gap-4">
              <div><div className="opacity-60 text-[10px] uppercase tracking-widest">Battery</div><div className="font-bold mt-1 flex items-center gap-1.5"><Battery className="size-3.5 text-primary" /> 84%</div></div>
              <div><div className="opacity-60 text-[10px] uppercase tracking-widest">Speed</div><div className="font-bold mt-1">8.2 m/s</div></div>
              <div><div className="opacity-60 text-[10px] uppercase tracking-widest">ETA</div><div className="font-bold mt-1">4m 12s</div></div>
            </div>
          </div>
        </Panel>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <Panel className="p-6">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">मार्ग योजना</div>
            <h3 className="text-xl font-extrabold mt-1">Mission queue</h3>
            <div className="mt-5 space-y-3">
              {[
                { n: "Plot #042 NDVI sweep", t: "08:30", icon: Plane },
                { n: "Plot B precision spray", t: "10:15", icon: SprayCan },
                { n: "Boundary patrol", t: "14:00", icon: MapPin },
              ].map((m) => (
                <div key={m.n} className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                  <div className="size-9 rounded-lg bg-primary/10 grid place-items-center">
                    <m.icon className="size-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{m.n}</div>
                    <div className="text-[11px] font-mono text-muted-foreground">{m.t}</div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
          <Panel className="p-6 bg-foreground text-background">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-60">AI Stress Analysis</div>
            <h3 className="text-xl font-extrabold mt-1">2 zones need attention</h3>
            <p className="text-sm opacity-70 mt-3 leading-relaxed">
              NDVI dropped to 0.42 in north-west sector. Likely water stress. Recommend deep watering tonight.
            </p>
            <button className="mt-5 w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm">
              Schedule precision spray
            </button>
          </Panel>
        </div>
      </div>
    </div>
    </LocalizedPage>
  );
}
