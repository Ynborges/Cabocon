import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWidgets } from "@/components/floating-widgets";
import { CookieBanner } from "@/components/cookie-banner";
import { Crown, Gem, Shield, Sparkles, Check, Mail, Phone, Video } from "lucide-react";

export const Route = createFileRoute("/parceiros-e-patrocinio")({
  head: () => ({
    meta: [
      { title: "Patrocínio e Cotas — CABO-CON XP" },
      { name: "description", content: "Conheça nossas cotas oficiais de patrocínio e descubra como conectar sua marca ao multiverso geek da Região Norte." },
      { property: "og:title", content: "Patrocínio e Cotas — CABO-CON XP" },
      { property: "og:description", content: "Cotas, ativações e oportunidades exclusivas para sua marca no Teatro Gebes Medeiros." },
    ],
  }),
  component: Parceiros,
});

const TIERS = [
  { 
    name: "Rank S", 
    icon: Crown, 
    color: "from-amber-500 to-amber-700", 
    price: "R$ 15.000", 
    desc: "A cota de patrocínio dominante com máxima visibilidade e exclusividade.", 
    perks: ["Tudo do Rank A incluído", "Logo dominante nas mídias", "Naming rights integrados", "Camisa oficial do evento", "Destaque amplo em Palco e Site", "Presença em Outdoors/Minidoors"] 
  },
  { 
    name: "Rank A", 
    icon: Gem, 
    color: "from-brand-medium to-brand-dark", 
    price: "R$ 8.000", 
    desc: "Espaço premium com ativações robustas e excelente retorno de mídia.", 
    perks: ["Tudo do Rank B incluído", "Vídeo institucional da marca", "Área de ativação de 16m²", "Logo estampada no Backdrop", "Destaque em materiais impressos", "Menções na abertura, meio e fim"] 
  },
  { 
    name: "Rank B", 
    icon: Shield, 
    color: "from-surface to-emerald-950", 
    price: "R$ 3.500", 
    desc: "Presença estratégica com interações diretas e conteúdo digital dedicado.", 
    perks: ["Tudo do Rank C incluído", "Logo em tamanho médio", "1 Post exclusivo no Feed/Reels", "Espaço físico de exposição", "Inserção em material digital", "Distribuição de brindes/cupons"] 
  },
  { 
    name: "Rank C", 
    icon: Sparkles, 
    color: "from-background to-surface", 
    price: "R$ 1.000", 
    desc: "A porta de entrada ideal para apoiar o cenário geek regional.", 
    perks: ["Status de Patrocinador Oficial", "Logo pequena nas artes", "Story dedicado de agradecimento", "Menção nominal no Instagram", "Nome exposto no Site oficial", "Presença no Banner do evento"] 
  },
];

const ADVANTAGES = [
  { title: "Marca em Destaque", desc: "Sua marca posicionada no centro das atenções da cultura pop amazonense." },
  { title: "Exposição para Milhares", desc: "Impacte diretamente um público presencial e qualificado no evento." },
  { title: "Presença Digital", desc: "Engajamento contínuo nas redes sociais oficiais e mídias do festival." },
  { title: "Ativação no Evento", desc: "Espaço físico dedicado para conectar seus produtos com o público ativo." },
  { title: "Relacionamento Direto", desc: "Interação orgânica e feedbacks genuínos com fãs de tecnologia e games." },
  { title: "Fortalecimento no Norte", desc: "Posicione e consolide a relevância da sua marca em toda a Região Norte." },
];

const PARTNERS_CATEGORIES = [
  {
    title: "Parceiro Oficial de Audiovisual e Cobertura",
    isSpecial: true,
    partners: ["Aero Frame"],
  },
  {
    title: "Mídias e Canais Parceiros",
    partners: ["Cosmo Press", "Loop Mídia", "Game Wire", "Cosplay Hub", "Nerd Now"],
  },
  {
    title: "Apoio Institucional e Cultural",
    partners: ["Teatro Gebes Medeiros", "Convergence", "Pop+", "Omnicon Group"],
  },
];

const STATS = [
  { value: "7 Mil", label: "Pessoas Estimadas" },
  { value: "11.6 Mil", label: "Visualizações em Reels" },
  { value: "1.4 Mil", label: "Visualizações em Vídeos" },
  { value: "Altamente", label: "Público Qualificado" },
];

function Parceiros() {
  return (
    <div className="min-h-screen bg-background text-foreground select-none relative">
      {/* Marca d'água de textura de onça/pelagem sutil no fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface/20 via-background to-background pointer-events-none opacity-40 mix-blend-color-dodge" />
      
      <SiteNav />
      
      <main className="relative z-10">
        
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/5 py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">// comercial.caboconxp</span>
            <h1 className="mt-4 text-6xl md:text-8xl font-anton uppercase italic tracking-wide leading-[0.85] text-white">
              MAIS QUE VISIBILIDADE,<br/>
              GERAMOS <span className="text-primary">CONEXÃO!</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-white/70 leading-relaxed">
              A CABO-CON XP oferece visibilidade real e conexão genuína com um público jovem, apaixonado e altamente engajado na cultura pop e tecnologia dentro de Manaus.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#cotas" className="w-full sm:w-auto text-center bg-primary text-primary-foreground font-black uppercase tracking-wider text-xs px-8 py-4 rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg">
                Ver Cotas Oficiais
              </a>
              <a href="#contato" className="w-full sm:w-auto text-center border border-white/10 text-white font-black uppercase tracking-wider text-xs px-8 py-4 rounded-full hover:bg-white/5 transition-colors">
                Falar com o Comercial
              </a>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-b border-white/5 bg-surface/20">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            {STATS.map((s) => (
              <div key={s.label} className="py-10 px-4 text-center">
                <div className="text-3xl md:text-5xl font-anton uppercase italic tracking-wide text-primary">{s.value}</div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Por Que Patrocinar Section */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center md:text-left mb-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">// vantagens comerciais</span>
            <h2 className="mt-2 text-3xl md:text-5xl font-anton uppercase italic text-white tracking-wide">Por que ser um <span className="text-primary">Parceiro?</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADVANTAGES.map((adv) => (
              <div key={adv.title} className="bg-surface/30 border border-white/5 rounded-2xl p-6">
                <h3 className="text-xl font-anton uppercase italic text-white tracking-wide">{adv.title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tiers / Cotas Section */}
        <section id="cotas" className="border-y border-white/5 bg-surface/10 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center md:text-left mb-12">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">// investimento e retorno</span>
              <h2 className="mt-2 text-3xl md:text-5xl font-anton uppercase italic text-white tracking-wide">Cotas de <span className="text-primary">Patrocínio</span></h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {TIERS.map((t) => (
                <div key={t.name} className="group relative border border-white/5 rounded-2xl overflow-hidden bg-background flex flex-col hover:border-primary/40 transition-all">
                  <div className={`h-24 bg-gradient-to-br ${t.color} relative grid place-items-center`}>
                    <t.icon className="size-10 text-white/80 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col bg-surface/20">
                    <h3 className="text-2xl font-anton uppercase italic tracking-wide text-white">{t.name}</h3>
                    <p className="text-sm font-mono font-bold text-primary mt-0.5">{t.price}</p>
                    <p className="mt-3 text-xs text-white/60 leading-relaxed">{t.desc}</p>
                    
                    <ul className="mt-5 space-y-2 flex-1">
                      {t.perks.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-xs text-white/80 leading-normal">
                          <Check className="size-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <a href="#contato" className="mt-6 block text-center border border-white/10 text-white font-black uppercase tracking-wider text-[10px] py-3 rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                      Garantir este Rank
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quem Está Com a Gente Section (Marcas e Parceiros) */}
        <section className="border-b border-white/5 bg-surface/30 py-24">
          <div className="max-w-7xl mx-auto px-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">// marcas confirmadas</span>
            <h2 className="mt-2 text-3xl md:text-5xl font-anton uppercase italic text-white tracking-wide">Quem está <span className="text-primary">com a gente</span></h2>

            <div className="mt-14 space-y-12">
              {PARTNERS_CATEGORIES.map((cat) => (
                <div key={cat.title}>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 mb-4">{cat.title}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {cat.partners.map((p) => {
                      const isAero = p === "Aero Frame";
                      return (
                        <div
                          key={p}
                          className={`aspect-[5/2] border rounded-xl grid place-items-center transition-all group relative overflow-hidden ${
                            isAero 
                              ? "border-primary/40 bg-surface/80 col-span-2 md:col-span-2 shadow-[0_0_15px_rgba(212,163,89,0.1)]" 
                              : "border-white/5 bg-background hover:border-primary/40"
                          }`}
                        >
                          {isAero && (
                            <div className="absolute top-2 right-2 flex items-center gap-1 bg-primary/10 border border-primary/20 text-primary text-[8px] font-black tracking-widest uppercase px-2 py-0.5 rounded-full">
                              <Video className="size-2 shrink-0" /> Produção Oficial
                            </div>
                          )}
                          <span className={`font-anton uppercase italic tracking-wide transition-colors ${
                            isAero 
                              ? "text-xl text-primary group-hover:scale-105 transition-transform" 
                              : "text-sm md:text-base text-white/40 group-hover:text-primary"
                          }`}>
                            {p}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contato" className="max-w-5xl mx-auto px-6 py-24">
          <div className="relative overflow-hidden border border-white/5 rounded-3xl p-10 md:p-16 bg-surface/40">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/20 pointer-events-none" />
            <div className="relative">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">// vamos construir juntos</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-anton uppercase italic text-white tracking-wide">
                Traga sua marca para o <br/><span className="text-primary">Universo Geek do Norte</span>
              </h2>
              <p className="mt-4 text-sm text-white/70 max-w-xl leading-relaxed">
                Junte-se à CABO-CON XP dias 19 e 20 de Setembro no Teatro Gebes Medeiros e faça parte desse movimento que transforma paixão em experiência comercial.
              </p>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href="mailto:caboconxp@gmail.com" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-black uppercase tracking-wider px-6 py-4 rounded-full text-xs hover:scale-105 active:scale-95 transition-transform shadow-lg">
                  <Mail className="size-4" /> caboconxp@gmail.com
                </a>
                <a href="https://wa.me/5516988777961" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-white/10 text-white font-black uppercase tracking-wider px-6 py-4 rounded-full text-xs hover:bg-white/5 transition-colors">
                  <Phone className="size-4 text-primary" /> (16) 98877-7961

                </a>
              </div>
            </div>
          </div>
        </section>
        
      </main>
      
      <SiteFooter />
      <FloatingWidgets />
      <CookieBanner />
    </div>
  );
}