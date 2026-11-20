import { createFileRoute } from "@tanstack/react-router";
import { Panel, PanelHeader, PageHeader } from "@/components/Card";
import { LocalizedPage } from "@/lib/i18n";
import { Upload, Camera, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";

export const Route = createFileRoute("/crop-health")({
  head: () => ({
    meta: [
      { title: "Crop Health AI — AgroVision" },
      { name: "description", content: "AI-powered crop disease and nutrient deficiency detection." },
    ],
  }),
  component: CropHealth,
});

const CROPS = ["Wheat", "Rice", "Cotton", "Tomato", "Maize"];
const RECENT = [
  { crop: "Tomato", disease: "Early Blight", conf: 94, tone: "destructive" as const },
  { crop: "Wheat", disease: "Healthy", conf: 98, tone: "primary" as const },
  { crop: "Rice", disease: "Nitrogen deficiency", conf: 87, tone: "warn" as const },
  { crop: "Cotton", disease: "Leaf curl virus", conf: 91, tone: "destructive" as const },
];

function CropHealth() {
  return (
    <LocalizedPage>
    <div className="space-y-8">
      <PageHeader
        eyebrow="फसल स्वास्थ्य"
        title="Detect disease in seconds with AI."
        description="Upload a photo of any leaf. Our model identifies 240+ diseases and nutrient gaps across 5 staple crops."
      />

      <div className="grid grid-cols-12 gap-6">
        <Panel className="col-span-12 lg:col-span-7 p-6 lg:p-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {CROPS.map((c, i) => (
              <button
                key={c}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors ${
                  i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/70 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="aspect-[4/3] rounded-2xl border-2 border-dashed border-border bg-secondary/40 grid place-items-center relative overflow-hidden group cursor-pointer hover:bg-secondary transition-colors">
            <div className="absolute inset-x-0 h-0.5 bg-primary/40 blur-sm animate-scan" />
            <div className="text-center p-8">
              <div className="size-16 rounded-2xl bg-primary/10 grid place-items-center mx-auto mb-4">
                <Upload className="size-7 text-primary" />
              </div>
              <p className="font-bold mb-1">Drop a leaf photo here</p>
              <p className="text-sm text-muted-foreground">or click to upload · JPG, PNG up to 10 MB</p>
              <button className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-bold">
                <Camera className="size-4" /> Use camera
              </button>
            </div>
          </div>
        </Panel>

        <Panel className="col-span-12 lg:col-span-5 p-6 lg:p-8 bg-foreground text-background">
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] opacity-70">
            <Sparkles className="size-3.5" /> Last analysis
          </div>
          <h3 className="text-2xl font-extrabold mt-3">Tomato · Early Blight</h3>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Confidence</div>
              <div className="text-3xl font-extrabold mt-1">94%</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest opacity-60">Severity</div>
              <div className="text-3xl font-extrabold mt-1 text-accent">Mid</div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-background/10 space-y-3 text-sm">
            <div className="flex gap-3">
              <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
              <div><span className="font-semibold">Treatment:</span> Apply Mancozeb 75% WP @ 2g/L water</div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
              <div><span className="font-semibold">Prevention:</span> Remove infected leaves, rotate crops</div>
            </div>
            <div className="flex gap-3">
              <AlertTriangle className="size-4 text-accent shrink-0 mt-0.5" />
              <div><span className="font-semibold">Watch for:</span> Spread to nearby plants within 3 days</div>
            </div>
          </div>
          <button className="mt-6 w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm">
            Order treatment from marketplace
          </button>
        </Panel>
      </div>

      <Panel>
        <PanelHeader hi="हाल के विश्लेषण" title="Recent scans" />
        <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {RECENT.map((r) => (
            <div key={r.crop + r.disease} className="rounded-2xl bg-secondary p-5">
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{r.crop}</div>
              <div className="font-bold mt-1">{r.disease}</div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Confidence</span>
                <span className={`text-sm font-bold text-${r.tone}`}>{r.conf}%</span>
              </div>
              <div className="mt-2 h-1 bg-foreground/5 rounded-full overflow-hidden">
                <div className={`h-full bg-${r.tone}`} style={{ width: `${r.conf}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
    </LocalizedPage>
  );
}
