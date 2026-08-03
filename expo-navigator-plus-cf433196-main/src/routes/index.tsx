import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { HeroCarousel } from "@/components/hero-carousel";
import { CountdownBar } from "@/components/countdown-bar";
import { FloatingWidgets } from "@/components/floating-widgets";
import { CookieBanner } from "@/components/cookie-banner";
import { SiteFooter } from "@/components/site-footer";
import { LineupSection } from "@/components/lineup-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CABO-CON XP 2026 — O Universo Geek do Norte" },
      { 
        name: "description", 
        content: "A experiência geek definitiva de Manaus. Conectando pessoas através da cultura pop, cosplay, games, animes e k-pop no Teatro Gebes Medeiros, 19 e 20 de Setembro." 
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <SiteNav />
      <main>
        <HeroCarousel />
        <CountdownBar />
        
        <LineupSection />
      </main>
      <SiteFooter />
      <FloatingWidgets />
      <CookieBanner />
    </div>
  );
}