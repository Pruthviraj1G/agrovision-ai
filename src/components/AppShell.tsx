import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Leaf,
  Droplets,
  Plane,
  Map,
  TrendingUp,
  Store,
  GraduationCap,
  Bell,
  Search,
  Languages,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LanguageProvider, translateText, type AppLanguage } from "@/lib/i18n";

const NAV = [
  { to: "/", label: "Dashboard", hi: "डैशबोर्ड", icon: LayoutDashboard },
  { to: "/crop-health", label: "Crop Health", hi: "फसल स्वास्थ्य", icon: Leaf },
  { to: "/irrigation", label: "Smart irrigation", hi: "स्मार्ट सिंचाई", icon: Droplets },
  { to: "/drones", label: "Drone Ops", hi: "ड्रोन निगरानी", icon: Plane },
  { to: "/farm-map", label: "Farm Map", hi: "खेत नक्शा", icon: Map },
  { to: "/yield", label: "Yield Forecast", hi: "पैदावार अनुमान", icon: TrendingUp },
  { to: "/marketplace", label: "Marketplace", hi: "बाज़ार", icon: Store },
  { to: "/learning", label: "Learning", hi: "शिक्षा", icon: GraduationCap },
] as const;

const LANGS: { code: AppLanguage; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [lang, setLang] = useState<AppLanguage>("en");
  const t = (text: string) => translateText(text, lang);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("agrovision-language");
    if (savedLanguage === "en" || savedLanguage === "hi" || savedLanguage === "mr") {
      setLang(savedLanguage);
    }
  }, []);

  function chooseLanguage(language: AppLanguage) {
    setLang(language);
    window.localStorage.setItem("agrovision-language", language);
  }

  return (
    <LanguageProvider language={lang}>
    <div lang={lang} className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar sticky top-0 h-screen">
        <Link to="/" className="flex items-center gap-3 px-6 h-20 border-b border-border">
          <div className="size-10 bg-primary rounded-xl grid place-items-center text-primary-foreground font-extrabold text-xl">A</div>
          <div>
            <div className="text-base font-extrabold tracking-tight uppercase leading-none">
              AgroVision <span className="text-primary">AI</span>
            </div>
            <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-1">
              कृषि दृष्टि • v1.0
            </div>
          </div>
        </Link>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          <div className="px-3 pt-2 pb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            {t("Operational Modules")}
          </div>
          {NAV.map(({ to, label, hi, icon: Icon }) => {
            const active = to === "/" ? path === "/" : path.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/80 hover:bg-sidebar-accent",
                )}
              >
                <Icon className="size-4 shrink-0" />
                  <span className="flex-1">{t(label)}</span>
                <span className={cn("text-[10px] font-mono opacity-60", active && "opacity-80")}>{lang === "en" ? hi : ""}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="rounded-2xl bg-foreground text-background p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest">{t("Sensors Online")}</span>
            </div>
            <div className="text-xs opacity-70 leading-relaxed">
              {t("All 14 field sensors transmitting. Last sync 12s ago.")}
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
          <div className="flex items-center gap-4 px-4 lg:px-8 h-16">
            <Link to="/" className="lg:hidden flex items-center gap-2">
              <div className="size-8 bg-primary rounded-lg grid place-items-center text-primary-foreground font-extrabold">A</div>
              <span className="font-extrabold tracking-tight uppercase text-sm">
                AgroVision <span className="text-primary">AI</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  aria-label={t("Search plots, crops, sensors…")}
                  placeholder={t("Search plots, crops, sensors…")}
                  className="w-full pl-9 pr-3 h-10 rounded-full bg-secondary text-sm placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>
            <div className="flex-1 md:hidden" />
            <div className="hidden sm:flex items-center bg-secondary rounded-full p-1 gap-1">
              <Languages className="size-4 ml-2 text-muted-foreground" aria-hidden="true" />
              {LANGS.map(({ code, label }) => (
                <button
                  key={code}
                  type="button"
                  aria-label={`${t("Choose language")}: ${label}`}
                  aria-pressed={lang === code}
                  onClick={() => chooseLanguage(code)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                    lang === code ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <label className="sm:hidden flex items-center gap-1.5 rounded-md bg-secondary px-2.5 h-9">
              <Languages className="size-4 text-muted-foreground" aria-hidden="true" />
              <select
                aria-label={t("Choose language")}
                value={lang}
                onChange={(event) => chooseLanguage(event.target.value as AppLanguage)}
                className="max-w-24 bg-transparent text-xs font-medium outline-none"
              >
                {LANGS.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
              </select>
            </label>
            <button type="button" aria-label={t("Notifications")} title={t("Notifications")} className="relative size-10 grid place-items-center rounded-full hover:bg-secondary transition-colors">
              <Bell className="size-4" />
              <span className="absolute top-2 right-2 size-2 rounded-full bg-accent" />
            </button>
            <div className="size-10 rounded-full bg-gradient-to-br from-primary to-primary/60 grid place-items-center text-primary-foreground font-bold text-sm">
              RK
            </div>
          </div>
          {/* Mobile nav scroller */}
          <nav className="lg:hidden flex gap-1 px-4 pb-3 overflow-x-auto scrollbar-none">
            {NAV.map(({ to, label, icon: Icon }) => {
              const active = to === "/" ? path === "/" : path.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={cn(
                    "shrink-0 flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground/80",
                  )}
                >
                  <Icon className="size-3.5" />
                  {t(label)}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="flex-1 px-4 lg:px-8 py-6 lg:py-8 max-w-[1500px] w-full mx-auto">
          {children}
        </main>

        <footer className="border-t border-border px-4 lg:px-8 py-6 mt-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary" /> {t("Sensors Online")}</span>
              <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-info" /> {t("Weather Sunny")}</span>
              <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-accent" /> {t("Tank 62%")}</span>
            </div>
            <span>{t("© 2026 AgroVision Intelligence Systems")}</span>
          </div>
        </footer>
      </div>
    </div>
    </LanguageProvider>
  );
}
