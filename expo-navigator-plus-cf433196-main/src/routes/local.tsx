import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FloatingWidgets } from "@/components/floating-widgets";
import { CookieBanner } from "@/components/cookie-banner";
import { MapPin, Navigation, Car, Clock } from "lucide-react";

export const Route = createFileRoute("/local")({
  head: () => ({
    meta: [
      { title: "Localização — CABO-CON XP" },
      {
        name: "description",
        content:
          "Saiba como chegar ao Millennium Shopping para a CABO-CON XP nos dias 15 e 16 de agosto.",
      },
      { property: "og:title", content: "Localização — CABO-CON XP" },
      {
        property: "og:description",
        content:
          "Endereço oficial do Millennium Shopping, local da CABO-CON XP em Manaus.",
      },
    ],
  }),
  component: LocalPagina,
});

function LocalPagina() {
  const MAPS_IFRAME_URL =
    "https://www.google.com/maps?q=Millennium+Shopping+Manaus&output=embed";

  return (
    <div className="min-h-screen bg-background text-foreground select-none relative">
      {/* Fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface/20 via-background to-background pointer-events-none opacity-40 mix-blend-color-dodge" />

      <SiteNav />

      <main className="relative z-10">
        {/* Cabeçalho */}
        <section className="relative overflow-hidden border-b border-white/5 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">
              // local.cboconxp
            </span>

            <h1 className="mt-4 text-6xl md:text-8xl font-anton uppercase italic tracking-wide leading-[0.85] text-white">
              COMO CHEGAR AO
              <br />
              <span className="text-primary">
                MILLENNIUM SHOPPING
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base text-white/70 leading-relaxed">
              A CABOQUINHO aconteceRA nos dias <strong>15 e 16 de agosto</strong>,
              no Millennium Shopping, um dos principais centros comerciais de
              Manaus. Planeje sua rota, chegue cedo e aproveite toda a
              programação do maior evento geek da região.
            </p>
          </div>
        </section>

        {/* Conteúdo */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-12 gap-8">
          {/* Mapa */}
          <div className="lg:col-span-8 flex flex-col h-full">
            <div className="relative border border-white/5 rounded-2xl overflow-hidden bg-surface/30 p-2 flex-1 shadow-2xl h-[450px] md:h-[550px]">
              <div className="absolute inset-0 bg-primary/5 pointer-events-none mix-blend-color-burn z-10" />

              <iframe
                src={MAPS_IFRAME_URL}
                className="w-full h-full rounded-xl border-0 grayscale opacity-90 contrast-125 hover:grayscale-0 transition-all duration-500"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa do Millennium Shopping"
              />
            </div>

            <a
              href="https://maps.google.com/?q=Millennium+Shopping+Manaus"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 bg-surface border border-white/10 text-white font-black uppercase tracking-wider text-xs px-6 py-4 rounded-xl hover:bg-white/5 hover:border-primary/40 transition-all group"
            >
              <Navigation className="size-4 text-primary group-hover:animate-pulse" />
              Abrir no Google Maps / Waze
            </a>
          </div>

          {/* Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Endereço */}
            <div className="bg-surface/30 border border-white/5 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 text-primary">
                  <MapPin className="size-5" />
                </div>

                <h2 className="font-anton uppercase italic text-white text-xl tracking-wide">
                  Endereço Oficial
                </h2>
              </div>

              <p className="mt-4 text-sm text-white/80 font-medium leading-relaxed">
                Av. Djalma Batista, 1661 - Chapada
              </p>

              <p className="text-xs text-white/50 mt-1 font-mono">
                Manaus - AM • CEP 69050-010
              </p>
            </div>

            {/* Como chegar */}
            <div className="bg-surface/30 border border-white/5 rounded-2xl p-6 flex-1">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 text-primary">
                  <Car className="size-5" />
                </div>

                <h2 className="font-anton uppercase italic text-white text-xl tracking-wide">
                  Como Chegar
                </h2>
              </div>

              <p className="mt-4 text-sm text-white/70 leading-relaxed">
                O Millennium Shopping está localizado na Avenida Djalma Batista,
                uma das principais vias de Manaus, oferecendo fácil acesso para
                quem vem de qualquer zona da cidade.
              </p>

              <div className="mt-5 space-y-3">
                <div className="bg-background/60 border border-white/5 rounded-lg px-4 py-3 text-sm text-white/80">
                  🚗 Estacionamento amplo disponível.
                </div>

                <div className="bg-background/60 border border-white/5 rounded-lg px-4 py-3 text-sm text-white/80">
                  🚕 Fácil acesso por Uber, 99 e aplicativos.
                </div>

                <div className="bg-background/60 border border-white/5 rounded-lg px-4 py-3 text-sm text-white/80">
                  🚌 Diversas linhas de ônibus passam pela Av. Djalma Batista.
                </div>

                <div className="bg-background/60 border border-white/5 rounded-lg px-4 py-3 text-sm text-white/80">
                  📍 Utilize o Google Maps ou Waze para encontrar a melhor rota.
                </div>
              </div>
            </div>

            {/* Evento */}
            <div className="bg-surface/30 border border-white/5 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 text-primary">
                  <Clock className="size-5" />
                </div>

                <h2 className="font-anton uppercase italic text-white text-xl tracking-wide">
                  Informações do Evento
                </h2>
              </div>

              <div className="space-y-3 text-sm text-white/70 leading-relaxed">
                <p>
                  📅 <strong>Datas:</strong> 15 e 16 de agosto.
                </p>

                <p>
                  📍 <strong>Local:</strong> Millennium Shopping.
                </p>

                <p>
                  ⏰ <strong>Chegue cedo:</strong> recomendamos chegar com pelo
                  menos 30 minutos de antecedência.
                </p>

                <p>
                  🎟️ Tenha seu ingresso em mãos para agilizar sua entrada.
                </p>

                <p>
                  🚗 O shopping conta com estacionamento para carros e motos.
                </p>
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