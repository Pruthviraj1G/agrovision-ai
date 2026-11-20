import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — AgroVision AI" },
      { name: "description", content: "Sign in to your AgroVision farm account." },
      { property: "og:title", content: "Sign in — AgroVision AI" },
      { property: "og:description", content: "Access your farm insights and saved profile." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return <main className="min-h-screen bg-background text-foreground" />;
}