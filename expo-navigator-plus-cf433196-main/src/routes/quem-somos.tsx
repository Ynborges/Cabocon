import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWidgets } from "@/components/floating-widgets";
import { CookieBanner } from "@/components/cookie-banner";
import { Sparkles, Users, Palette, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { title: "Quem Somos — CABO-CON XP" },
      { name: "description", content: "Conheça o propósito por trás da CABO-CON XP, a experiência geek definitiva de Manaus que une a cultura do Norte ao universo pop." },
      { property: "og:title", content: "Quem Somos — CABO-CON XP" },
      { property: "og:description", content: "Valorizando nossa identidade, nossa gente e nossa paixão pela cultura geek em Manaus." },
    ],
  }),
  component: QuemSomos,
});

const STATS = [
  { value: "7 MIL", label: "Pessoas Rotativas" },
  { value: "19 e 20", label: "Setembro de 2026" },
  { value: "4 RANKS", label: "Cotas de Patrocínio" },
  { value: "1º", label: "Evento Imersivo Regional" },
];

const VALUES = [
  { icon: Sparkles, title: "Identidade Nortista", desc: "Criado em Manaus para valorizar nossa gente, misturando nossa cultura da região norte com o universo geek." },
  { icon: Users, title: "Experiência Inclusiva", desc: "Um ecossistema montado para todas as idades reunindo entretenimento, tecnologia, cosplay e muita diversão." },
  { icon: Palette, title: "Valorização do Artista", desc: "Espaço garantido e de destaque no Artist Alley para quadrinistas, ilustradores e criadores locais exporem suas obras." },
  { icon: ShieldAlert, title: "Mais que Visibilidade", desc: "Geramos conexões genuínas e fortalecimento real de marcas parceiras dentro da nossa comunidade altamente engajada." },
];

const TIMELINE = [
  { year: "MAIO 2026", title: "Lançamento do Projeto", desc: "Nascimento oficial dos canais da CABO-CON XP nas redes sociais, gerando os primeiros posts virais e reels de grande alcance." },
  { year: "JUNHO 2026", title: "Abertura dos Ranks", desc: "Apresentação oficial do plano comercial do evento, abrindo negociações das cotas de patrocínio (Rank C até o lendário Rank S)." },
  { year: "SET 2026", title: "A Experiência Definitiva", desc: "Realização dos dois dias históricos de imersão total no Teatro Gebes Medeiros com dubladores, influencers, Just Dance e Arena Gamer." },
];

function QuemSomos() {
  return (
    <div className="min-h-screen bg-background text-foreground select-none">
      <SiteNav />
      <main>
        {/* Seção Hero */}
        <section className="relative overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,oklch(0.62_0.24_305/0.1),transparent_60%),radial-gradient(circle_at_80%_60%,oklch(0.92_0.18_100/0.08),transparent_55%)]" />
          <div className="relative max-w-7xl mx-auto px-6 py-28 md:py-40">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">
              // about.caboconxp
            </span>
            <h1 className="mt-4 text-6xl md:text-8xl font-anton uppercase italic tracking-wide leading-[0.85] text-white">
              A EXPERIÊNCIA<br />
              GEEK DEFINITIVA<br />
              <span className="text-primary">DE MANAUS.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-base text-white/70 leading-relaxed">
              A CABO-CON XP é muito mais que um evento cultural e geek. Nascemos com a missão de conectar pessoas através da cultura pop, cosplay, games, animes, k-pop e quadrinhos, unindo o DNA da nossa região com os maiores universos do entretenimento.
            </p>
          </div>
        </section>

        {/* Seção de Métricas / Estatísticas */}
        <section className="border-b border-white/5 bg-surface/40">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            {STATS.map((s) => (
              <div key={s.label} className="py-10 px-4 text-center first:pl-0">
                <div className="text-4xl md:text-5xl font-anton uppercase italic tracking-wide text-primary">{s.value}</div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Seção Manifesto / Valores */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">// nosso manifesto</span>
          <h2 className="mt-3 text-4xl md:text-6xl font-anton uppercase italic tracking-wide text-white">No que acreditamos</h2>
          <div className="mt-12 grid md:grid-cols-2 gap-4">
            {VALUES.map((v) => (
              <div key={v.title} className="border border-white/5 rounded-xl p-8 bg-surface/40 hover:border-primary/50 transition group">
                <v.icon className="size-7 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-anton uppercase italic tracking-wide text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Linha do Tempo / Trajetória */}
        <section className="border-y border-white/5 bg-surface/30">
          <div className="max-w-7xl mx-auto px-6 py-24">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">// trajetória</span>
            <h2 className="mt-3 text-4xl md:text-6xl font-anton uppercase italic tracking-wide text-white">Construindo<br/>o Movimento</h2>
            <div className="mt-14 relative">
              <div className="absolute left-[7px] md:left-1/2 top-0 bottom-0 w-px bg-white/10" />
              <div className="space-y-12">
                {TIMELINE.map((t, i) => (
                  <div key={t.year} className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                    <div className={`pl-8 md:pl-0 ${i % 2 ? "md:text-left" : "md:text-right"}`}>
                      <div className="absolute left-0 md:left-1/2 top-1.5 size-3.5 rounded-full bg-primary -translate-x-[5px] md:-translate-x-1/2 ring-4 ring-background" />
                      <div className="font-mono text-xs text-primary font-bold tracking-widest">{t.year}</div>
                      <h3 className="mt-1 text-2xl font-anton uppercase italic tracking-wide text-white">{t.title}</h3>
                      <p className="mt-2 text-sm text-white/60 leading-relaxed">{t.desc}</p>
                    </div>
                    <div />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Seção CTA Final */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-background" />
          <div className="relative max-w-5xl mx-auto px-6 py-24 text-center">
            <h2 className="text-4xl md:text-6xl font-anton uppercase italic tracking-wide text-white">
              Sua marca em destaque<br/><span className="text-primary">no universo do Norte.</span>
            </h2>
            <p className="mt-6 text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
              19 e 20 de Setembro · Teatro Gebes Medeiros. Junte-se a nós para gerar conexão genuína com um público altamente engajado e fiel.
            </p>
            <a href="mailto:caboconxp@gmail.com" className="inline-block mt-8 bg-primary text-primary-foreground font-black uppercase tracking-wider text-xs px-8 py-4 rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg">
              Seja um Patrocinador
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWidgets />
      <CookieBanner />
    </div>
  );
}