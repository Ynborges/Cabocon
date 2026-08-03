import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWidgets } from "@/components/floating-widgets";
import { CookieBanner } from "@/components/cookie-banner";
import { Trophy, Users, Tv, Sparkles, Swords, Flame, ExternalLink, MapPin, CalendarClock, Coins } from "lucide-react";

type Competition = {
  id: string;
  name: string;
  category: string;
  modality: string;
  format: string;
  price: string;
  date: string;
  time: string;
  location: string;
  imageUrl: string;
  formUrl: string;
};

const CONCURSOS = [
  {
    icon: Flame,
    title: "Concurso de K-Pop",
    subtitle: "(Solo e Trio)",
    desc: "Traga sua coreografia e domine o palco principal na competição mais eletrizante de Manaus. Avaliação por jurados especializados.",
    tag: "DESTAQUE"
  },
  {
    icon: Trophy,
    title: "Concurso de Cosplay",
    subtitle: "(Adulto e Infantil)",
    desc: "A passarela definitiva para os melhores cosplayers da região. Divisão por categorias para garantir espaço desde os pequenos até os veteranos.",
    tag: "PREMIAÇÃO"
  },
  {
    icon: Sparkles,
    title: "Concurso de Cospobre",
    subtitle: "Criatividade sem limites",
    desc: "A categoria onde o que vale é a zoeira, a gambiarra e o improviso genial. Diversão garantida com os melhores cospobres do Norte.",
    tag: "DIVERSÃO"
  }
];

const COMPETITIONS: Competition[] = [
  {
    id: "ff-inclusivo",
    name: "Caboquinho — Free Fire Inclusivo",
    category: "Free Fire",
    modality: "Inclusivo",
    format: "Squad · 4 jogadores",
    price: "R$ 40",
    date: "15/08",
    time: "13H",
    location: "Millennium Shopping",
    imageUrl: "/free fire.jpeg", 
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc_dKU3EPnHmNv4UQRYT_RvwHMe_3X6b8kUeFvByl6P9ZvlvQ/viewform",
  },
  {
    id: "ff-masculino",
    name: "Caboquinho — Free Fire Masculino",
    category: "Free Fire",
    modality: "Masculino",
    format: "Squad · 4 jogadores",
    price: "R$ 40",
    date: "15/08",
    time: "13H",
    location: "Millennium Shopping",
    imageUrl: "/free fire.jpeg",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdGpTANEc8DFI4dY1PYA1d3u_m3TE2ZWMjKnqjHEkdf1wDW1w/viewform",
  },
  {
    id: "clash-royale",
    name: "Caboquinho — Clash Royale",
    category: "Clash Royale",
    modality: "Livre",
    format: "1x1 · Chave eliminatória",
    price: "R$ 30",
    date: "16/08",
    time: "14H",
    location: "Millennium Shopping",
    imageUrl: "/clash royale.jpeg",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfSo87N0zLZGX72A7Q_3BYLhVF1JOSgGzc1ZtrOa3awJiliUg/viewform",
  },
  {
    id: "brawl-stars",
    name: "Caboquinho — Brawl Stars",
    category: "Brawl Stars",
    modality: "Livre",
    format: "Trio · 3 jogadores",
    price: "R$ 30/Equipe",
    date: "16/08",
    time: "14H",
    location: "Millennium Shopping",
    imageUrl: "/brawl stars.jpeg",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdh5elbvJM-Rnvu5Z1EAkPZnY4GEfiYdw8dODpdiPR_gNxW9Q/viewform",
  },
  {
    id: "wild-rift",
    name: "Caboquinho — Wild Rift",
    category: "Wild Rift",
    modality: "Livre",
    format: "Time · 5 jogadores",
    price: "R$ 30",
    date: "15/08",
    time: "13H",
    location: "Millennium Shopping",
    imageUrl: "/lol.jpeg",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScF7R0OV30HsroOtvmlQJpdNvsF2RtkHMTNqhEhROSvctFpeA/viewform",
  },
];

const ARENAS = [
  { icon: Swords, title: "Card Game", desc: "Mesas liberadas e torneios dedicados para os principais TCGs da atualidade. Traga seu deck." },
  { icon: Tv, title: "Just Dance (Telão)*", desc: "Siga os passos na frente do super telão oficial do evento. Diversão rotativa para o público dançar junto." },
  { icon: Users, title: "Retro Games", desc: "Consoles clássicos e fliperamas para você relembrar os grandes sucessos que moldaram a indústria." },
  { icon: Swords, title: "Beyblade", desc: "Prepare seu pião de batalha! Arenas oficiais abertas para disputas nostálgicas e campeonatos rápidos." }
];

export const Route = createFileRoute("/competicoes")({
  head: () => ({
    meta: [
      { title: "Competições — CABO-CON XP" },
      { name: "description", content: "Participe dos maiores concursos de K-Pop, Cosplay, Cospobre e campeonatos de eSports de Manaus na CABO-CON XP." },
    ],
  }),
  component: CompeticoesPage,
});

function CompeticoesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground select-none relative selection:bg-primary selection:text-primary-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface/20 via-background to-background pointer-events-none opacity-40 mix-blend-color-dodge" />
      
      <SiteNav />
      
      <main className="relative z-10">
        <section className="relative overflow-hidden border-b border-white/5 py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">
              // arena.caboconxp
            </span>
            <h1 className="mt-4 text-6xl md:text-8xl font-anton uppercase italic tracking-wide leading-[0.85] text-white">
              GRANDES<br />
              <span className="text-primary">COMPETIÇÕES</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-white/70 leading-relaxed">
              Chegou a hora de mostrar o seu talento, garantir premiações e cravar o seu nome na história do maior ecossistema geek de Manaus. Prepare sua performance, seu deck ou seu cosplay!
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center md:text-left mb-12">
            <h2 className="text-3xl md:text-5xl font-anton uppercase italic text-white tracking-wide">
              Concursos <span className="text-primary">de Palco</span>
            </h2>
            <p className="text-sm text-white/50 mt-2">Inscrições abertas em breve nas redes oficiais.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {CONCURSOS.map((c) => (
              <article 
                key={c.title} 
                className="relative bg-surface/30 border border-white/5 rounded-2xl p-8 hover:border-primary/40 hover:-translate-y-1 transition-all group overflow-hidden"
              >
                <span className="absolute top-4 right-4 bg-primary/10 border border-primary/20 text-primary text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full">
                  {c.tag}
                </span>

                <c.icon className="size-8 text-primary mb-6 group-hover:scale-110 transition-transform" />
                
                <h3 className="text-2xl font-anton uppercase italic tracking-wide text-white leading-tight">
                  {c.title}
                </h3>
                <span className="text-sm font-bold text-primary block mt-1 font-mono uppercase tracking-wide">
                  {c.subtitle}
                </span>
                
                <p className="mt-4 text-sm text-white/60 leading-relaxed">
                  {c.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/5 bg-surface/10 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center md:text-left mb-12">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono block mb-2">
                // e-sports.2026
              </span>
              <h2 className="text-3xl md:text-5xl font-anton uppercase italic text-white tracking-wide">
                Arena <span className="text-primary">Caboquinho</span>
              </h2>
              <p className="mt-4 max-w-xl text-white/60 text-sm mx-auto md:mx-0">
                Cinco campeonatos oficiais no palco eSports. Escolha sua modalidade e garanta a vaga do seu time —
                a inscrição é feita pelo formulário oficial de cada competição.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {COMPETITIONS.map((c) => (
                <article
                  key={c.id}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-surface hover:border-primary transition-all hover:-translate-y-1 flex flex-col"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img 
                      src={c.imageUrl} 
                      alt={c.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20" />
                    <div className="relative h-full w-full p-4 flex flex-col justify-between z-10">
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur px-2 py-0.5 rounded text-white">
                          {c.modality}
                        </span>
                        <span className="text-[11px] font-black uppercase tracking-wider bg-primary text-primary-foreground px-2.5 py-1 rounded shadow-lg">
                          {c.price}
                        </span>
                      </div>
                      
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary">{c.category}</span>
                        <h2 className="mt-1 text-lg font-black uppercase italic tracking-tight leading-tight text-white">{c.name}</h2>
                        <p className="text-xs text-white/60">{c.format}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 mt-auto relative z-10 bg-surface flex flex-col gap-4">
                    <a
                      href={c.formUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-xs px-6 py-3 rounded-full hover:opacity-90 transition"
                    >
                      Inscreva-se
                      <ExternalLink className="size-3.5" />
                    </a>
                    
                    <div className="border-t border-white/5 pt-3 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-xs text-white/50">
                        <Coins className="size-3.5 text-primary" />
                        <span>Valor: <strong className="text-white/80">{c.price}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/50">
                        <CalendarClock className="size-3.5 text-primary" />
                        <span><strong className="text-white/80">{c.date}</strong> às <strong className="text-white/80">{c.time}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/50">
                        <MapPin className="size-3.5 text-primary" />
                        <span className="truncate" title={c.location}>{c.location}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 bg-surface/20 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center md:text-left mb-12">
              <h2 className="text-3xl md:text-5xl font-anton uppercase italic text-white tracking-wide">
                Arenas <span className="text-primary">& Jogos</span>
              </h2>
              <p className="text-sm text-white/50 mt-2">Atividades rotativas e livres durante os dois dias de evento.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {ARENAS.map((a) => (
                <div 
                  key={a.title} 
                  className="bg-background/80 border border-white/5 rounded-xl p-6 hover:border-accent/40 transition-colors"
                >
                  <a.icon className="size-6 text-accent mb-4" />
                  <h3 className="text-lg font-anton uppercase italic text-white tracking-wide">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/60 leading-relaxed">
                    {a.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl md:text-6xl font-anton uppercase italic text-white tracking-wide leading-none">
            VAI FICAR SÓ <br /><span className="text-primary">OLHANDO?</span>
          </h2>
          <p className="mt-6 text-sm text-white/70 max-w-lg mx-auto leading-relaxed">
            Garanta sua vaga no Teatro Gebes Medeiros. Os editais com os regulamentos completos de cada concurso serão liberados no nosso canal oficial.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/" className="w-full sm:w-auto bg-primary text-primary-foreground font-black uppercase tracking-wider text-xs px-8 py-4 rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg">
              Garantir Meu Ingresso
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