import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWidgets } from "@/components/floating-widgets";
import { CookieBanner } from "@/components/cookie-banner";
import { Link } from "@tanstack/react-router";
import {
  Sparkles,
  Star,
  Gamepad2,
  Camera,
  Tv,
  Mic2,
  Users,
  Palette,
  Music4,
  Flame,
  Heart,
} from "lucide-react";

export const Route = createFileRoute("/motivos-para-ir")({
  head: () => ({
    meta: [
      { title: "Motivos para ir — CABO-CON XP" },
      { name: "description", content: "11 motivos para você não ficar de fora do maior evento cultural e geek de Manaus." },
      { property: "og:title", content: "Motivos para ir — CABO-CON XP" },
      { property: "og:description", content: "Grandes dubladores nacionais, competições épicas de cosplay e K-Pop, Arena Gamer e muito mais." },
    ],
  }),
  component: MotivosParaIr,
});

const REASONS = [
  { icon: Star, title: "Vozes Marcantes", desc: "Grandes dubladores nacionais de personagens lendários dividindo o mesmo palco com você.", tag: "01" },
  { icon: Camera, title: "Cosplay Inclusivo", desc: "Concurso e desfiles para todas as idades com espaço dedicado para a melhor cena cosplay.", tag: "02" },
  { icon: Flame, title: "Concurso K-Pop", desc: "Competições eletrizantes em categorias Solo e Trio com os melhores grupos da região.", tag: "03" },
  { icon: Gamepad2, title: "Arena Gamer & Retrô", desc: "Campeonatos competitivos, consoles clássicos e espaço Just Dance com telão.", tag: "04" },
  { icon: Palette, title: "Artist Alley", desc: "Espaço dedicado para quadrinistas, ilustradores e criadores locais exporem suas artes.", tag: "05" },
  { icon: Tv, title: "Áreas Temáticas", desc: "Espaços imersivos inspirados nos seus animes, séries, filmes e universos preferidos.", tag: "06" },
  { icon: Mic2, title: "Creators e Influencers", desc: "Painéis e bate-papos exclusivos com os maiores criadores de conteúdo do Norte.", tag: "07" },
  { icon: Music4, title: "Cultura e Diversão", desc: "Uma mistura única da nossa identidade regional nortista com o universo geek.", tag: "08" },
  { icon: Users, title: "Público Apaixonado", desc: "Uma estimativa de 7 mil pessoas altamente engajadas compartilhando a mesma paixão.", tag: "09" },
  { icon: Sparkles, title: "Teatro Gebes Medeiros", desc: "Um local histórico e de fácil acesso totalmente adaptado para a experiência do evento.", tag: "10" },
  { icon: Heart, title: "Mais que Visibilidade", desc: "Dois dias imersivos gerando conexões reais que vão transformar a sua visão de festival.", tag: "11" },
];

const TESTIMONIALS = [
  { quote: "Conhecer a voz do meu personagem favorito na minha cidade foi indescritível. Não perco por nada!", author: "Yan, 20 — Manaus", gradient: "from-orange-500 to-amber-700" },
  { quote: "A energia do concurso de K-Pop é surreal. O telão de Just Dance não deixou ninguém parado.", author: "Cauany, 19 — Manaus", gradient: "from-fuchsia-500 to-purple-800" },
  { quote: "O mix da cultura do Norte com o mundo geek ficou perfeito. O Artist Alley estava sensacional.", author: "Gabriel, 23 — Manaus", gradient: "from-cyan-400 to-blue-800" },
];

function MotivosParaIr() {
  return (
    <div className="min-h-screen bg-background text-foreground select-none">
      <SiteNav />
      <main>
        {/* Seção Hero */}
        <section className="relative overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,oklch(0.92_0.18_100/0.08),transparent_55%),radial-gradient(circle_at_10%_80%,oklch(0.62_0.24_305/0.1),transparent_60%)]" />
          <div className="relative max-w-7xl mx-auto px-6 py-28 md:py-40">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">
              // why.caboconxp
            </span>
            <h1 className="mt-4 text-6xl md:text-8xl font-anton uppercase italic tracking-wide leading-[0.85] text-white">
              11 motivos<br/>
              pra você <span className="text-primary">não ficar</span><br/>
              de fora.
            </h1>
            <p className="mt-8 max-w-2xl text-base text-white/70 leading-relaxed">
              A CABO-CON XP valoriza a nossa identidade, nossa gente e nossa paixão, misturando a força da região Norte com a cultura pop em uma experiência imersiva completa.
            </p>
          </div>
        </section>

        {/* Grid de Motivos */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {REASONS.map((r) => (
              <article
                key={r.tag}
                className="group relative border border-white/5 rounded-xl p-8 bg-surface/40 hover:border-primary hover:-translate-y-1 transition-all overflow-hidden"
              >
                {/* Tag Numérica usando Anton com opacidade */}
                <span className="absolute top-2 right-4 text-5xl font-anton italic text-white/5 group-hover:text-primary/20 transition-colors select-none">
                  {r.tag}
                </span>
                <r.icon className="size-7 text-primary mb-5 relative" />
                <h3 className="text-xl font-anton uppercase italic tracking-wide relative text-white">{r.title}</h3>
                <p className="mt-2 text-sm text-white/60 relative leading-relaxed">{r.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Depoimentos / Vozes da Arena */}
        <section className="border-y border-white/5 bg-surface/30">
          <div className="max-w-7xl mx-auto px-6 py-24">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">// vozes da arena</span>
            <h2 className="mt-3 text-4xl md:text-6xl font-anton uppercase italic tracking-wide text-white">Quem foi,<br/>volta sempre</h2>
            <div className="mt-12 grid md:grid-cols-3 gap-4">
              {TESTIMONIALS.map((t) => (
                <figure key={t.author} className="relative border border-white/5 rounded-xl p-8 bg-background overflow-hidden">
                  <div className={`absolute -top-10 -right-10 size-40 rounded-full bg-gradient-to-br ${t.gradient} opacity-20 blur-2xl`} />
                  <Sparkles className="size-5 text-primary mb-4" />
                  <blockquote className="text-base font-bold italic leading-relaxed text-white/90">"{t.quote}"</blockquote>
                  <figcaption className="mt-6 text-[10px] font-mono uppercase tracking-wider text-white/40">— {t.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-background" />
          <div className="relative max-w-5xl mx-auto px-6 py-24 text-center">
            <h2 className="text-4xl md:text-6xl font-anton uppercase italic tracking-wide text-white">
              Convencido?<br/><span className="text-primary">Pega seu ingresso.</span>
            </h2>
            <p className="mt-6 text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
              19 e 20 de Setembro · Teatro Gebes Medeiros. Os ingressos para a experiência definitiva do Norte são limitados pela capacidade do local.[cite: 1]
            </p>
            <Link to="/" className="inline-block mt-8 bg-primary text-primary-foreground font-black uppercase tracking-wider text-xs px-8 py-4 rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg">
              Comprar ingresso
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWidgets />
      <CookieBanner />
    </div>
  );
}