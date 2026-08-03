import { useMemo, useState } from "react";
import { X, ExternalLink, MapPin, CalendarClock, Coins, Trophy } from "lucide-react";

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
  imageUrl: string; // Caminho/URL da imagem
  formUrl: string;
  desc: string;
};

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
    desc: "Torneio oficial de Free Fire Inclusivo na Arena Caboquinho. Monte seu squad e dispute a premiação em uma estrutura completa de eSports.",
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
    desc: "A disputa pela booyah definitiva no Free Fire Masculino. Traga a sua guild e domine o mapa contra os melhores times da região.",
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
    desc: "Duelos 1x1 diretos na arena do Clash Royale. Teste seus decks, ciclos e posicionamentos no mata-mata decisivo.",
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
    desc: "Combate rápido em equipes de 3 no Brawl Stars. Sinergia, meta afinado e gameplay dinâmico valendo o título.",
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
    desc: "O MOBA mobile da Riot Games no palco do evento. Monte seu time de 5 e dispute o Rift no Millennium Shopping.",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScF7R0OV30HsroOtvmlQJpdNvsF2RtkHMTNqhEhROSvctFpeA/viewform",
  },
];

const CATEGORIES = ["Todas", "Free Fire", "Clash Royale", "Brawl Stars", "Wild Rift"] as const;

export function LineupSection() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Todas");
  const [selected, setSelected] = useState<Competition | null>(null);

  const filtered = useMemo(
    () => COMPETITIONS.filter((c) => category === "Todas" || c.category === category),
    [category],
  );

  return (
    <section id="arena-caboquinho" className="relative max-w-7xl mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary font-mono">
            // e-sports.2026
          </span>
          <h2 className="mt-3 text-5xl md:text-7xl font-anton uppercase italic tracking-wide leading-[0.9] text-white">
            ARENA<br />
            <span className="text-primary">CABOQUINHO</span>
          </h2>
        </div>
        <p className="max-w-sm text-white/60 text-sm leading-relaxed">
          Cinco campeonatos oficiais no palco eSports. Garanta a vaga da sua equipe se inscrevendo diretamente pelo formulário de cada modalidade.
        </p>
      </div>

      {/* Filtro por Categoria */}
      <div className="flex items-center gap-3 flex-wrap mb-10">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 w-16">Jogo</span>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full border transition-all ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-white/10 text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="text-xs font-mono text-white/40 mb-6">
        {filtered.length.toString().padStart(2, "0")} / {COMPETITIONS.length.toString().padStart(2, "0")} modalidades
      </div>

      {filtered.length === 0 ? (
        <div className="border border-white/5 rounded-xl py-20 text-center text-white/50">
          Nenhum campeonato encontrado para esta categoria.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-surface hover:border-primary transition-all hover:-translate-y-1 flex flex-col justify-between"
            >
              {/* Topo com Imagem e Overlay Gradiente */}
              <button 
                onClick={() => setSelected(c)}
                className="aspect-[16/9] w-full relative overflow-hidden text-left cursor-pointer group"
              >
                {/* Imagem de Fundo */}
                <img 
                  src={c.imageUrl} 
                  alt={c.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Camada para escurecer a imagem e destacar o texto */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-black/60 to-black/30" />
                
                {/* Badges superiores */}
                <div className="absolute top-3 left-3 right-3 flex justify-between items-start z-10">
                  <span className="text-[9px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur px-2.5 py-1 rounded text-white border border-white/10">
                    {c.modality}
                  </span>
                  <span className="text-[11px] font-black uppercase tracking-wider bg-primary text-primary-foreground px-2.5 py-1 rounded shadow-lg">
                    {c.price}
                  </span>
                </div>

                {/* Textos sobre a imagem */}
                <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary">{c.category}</span>
                  <h3 className="mt-0.5 text-xl font-anton uppercase italic tracking-wide leading-tight text-white">{c.name}</h3>
                  <p className="text-xs text-white/70 font-mono mt-0.5">{c.format}</p>
                </div>
              </button>

              {/* Informações Rápidas e Ações */}
              <div className="p-4 bg-surface flex flex-col gap-4 border-t border-white/5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <CalendarClock className="size-3.5 text-primary shrink-0" />
                    <span><strong className="text-white/90">{c.date}</strong> às <strong className="text-white/90">{c.time}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <MapPin className="size-3.5 text-primary shrink-0" />
                    <span className="truncate" title={c.location}>{c.location}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setSelected(c)}
                    className="flex-1 border border-white/10 text-white font-bold uppercase tracking-wider text-[11px] px-3 py-2.5 rounded-full hover:bg-white/5 transition text-center"
                  >
                    Detalhes
                  </button>

                  <a
                    href={c.formUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground font-black uppercase tracking-wider text-[11px] px-4 py-2.5 rounded-full hover:opacity-90 transition text-center"
                  >
                    Inscrever
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && <CompetitionModal competition={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function CompetitionModal({ competition, onClose }: { competition: Competition; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-surface border border-white/10 rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 size-10 rounded-full bg-black/60 hover:bg-primary hover:text-primary-foreground grid place-items-center text-white transition-colors"
          aria-label="Fechar"
        >
          <X className="size-4" />
        </button>

        {/* Modal Header com Imagem */}
        <div className="relative h-48 md:h-64 w-full overflow-hidden">
          <img 
            src={competition.imageUrl} 
            alt={competition.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6 z-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] bg-black/60 backdrop-blur px-2.5 py-1 rounded text-primary border border-primary/20">
              {competition.category}
            </span>
            <h3 className="mt-2 text-2xl md:text-4xl font-anton uppercase italic tracking-wide leading-none text-white">
              {competition.name}
            </h3>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <p className="text-white/80 leading-relaxed text-sm">{competition.desc}</p>

          <div className="grid grid-cols-2 gap-4 bg-background/50 border border-white/5 p-4 rounded-xl">
            <div className="flex items-center gap-2.5">
              <Coins className="size-4 text-primary" />
              <div>
                <span className="block text-[10px] text-white/40 uppercase font-mono">Taxa / Inscrição</span>
                <span className="text-sm font-bold text-white">{competition.price}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Trophy className="size-4 text-primary" />
              <div>
                <span className="block text-[10px] text-white/40 uppercase font-mono">Formato</span>
                <span className="text-sm font-bold text-white">{competition.format}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <CalendarClock className="size-4 text-primary" />
              <div>
                <span className="block text-[10px] text-white/40 uppercase font-mono">Data & Horário</span>
                <span className="text-sm font-bold text-white">{competition.date} às {competition.time}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <MapPin className="size-4 text-primary" />
              <div>
                <span className="block text-[10px] text-white/40 uppercase font-mono">Local</span>
                <span className="text-sm font-bold text-white truncate">{competition.location}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3">
            <a
              href={competition.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground font-black uppercase tracking-wider text-xs px-6 py-4 rounded-full hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg"
            >
              Acessar Formulário no Forms
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}