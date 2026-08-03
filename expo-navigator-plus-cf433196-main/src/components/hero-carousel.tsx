import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import crowd from "@/assets/cabocon1.png";
import cosplay from "@/assets/hero-cosplay.jpg";
import stage from "@/assets/hero-stage.jpg";

const slides = [
  {
    img: crowd,
    title: (
      <>
        <br />
        <span className="text-primary"></span>
      </>
    ),
    desc: "",
    // Propriedade customizada para ajustar como a imagem se comporta
    objectFit: "object-cover object-center md:object-contain", // No mobile cobre, na tela grande mostra completa
  },
  {
    img: cosplay,
    eyebrow: "Fellowship Forever",
    title: (
      <>
        A Reunião <span className="text-primary">Lendária.</span>
      </>
    ),
    desc: "O elenco original sobe ao palco principal para uma celebração única e irrepetível.",
    objectFit: "object-cover object-top",
  },
  {
    img: stage,
    eyebrow: "Palco Thunder",
    title: (
      <>
        Painéis que <span className="text-primary">Quebram a Internet.</span>
      </>
    ),
    desc: "Estúdios, revelações exclusivas, trailers inéditos e estreias mundiais.",
    objectFit: "object-cover object-center",
  },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);
  const slide = slides[i];
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setI((p) => (p + 1) % slides.length);

  return (
    /* Ajustado min-h e h-auto para telas grandes para dar respiro ao banner */
    <div className="relative w-full aspect-[16/9] md:aspect-[21/9] min-h-[480px] lg:min-h-[600px] bg-background overflow-hidden flex items-center justify-center">
      
      {/* Imagem do Slide */}
      <img
        src={slide.img}
        alt=""
        width={1920}
        height={832}
        className={`absolute inset-0 w-full h-full transition-all duration-500 ${
          slide.objectFit || "object-cover object-center"
        } opacity-85`}
      />

      {/* Degradês para integração suave com o fundo do site */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/30 to-transparent pointer-events-none" />

      {/* Botões de Navegação */}
    

      {/* Conteúdo de Texto sobreposto */}
      <div className="absolute bottom-12 lg:bottom-16 left-6 lg:left-16 max-w-xl pr-6 z-10">
        <span className="inline-block mb-3 px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-[10px] font-bold tracking-widest uppercase rounded">
          {slide.eyebrow}
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black uppercase italic leading-none mb-4 tracking-tighter text-white drop-shadow-md">
          {slide.title}
        </h1>
        <p className="text-sm lg:text-base text-white/80 font-medium mb-6 max-w-lg drop-shadow">
          {slide.desc}
        </p>
        <div className="flex gap-3">
          <button className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-black uppercase text-xs tracking-wider hover:scale-105 active:scale-95 transition-transform shadow-lg">
            Garantir Ingresso
          </button>
          <button className="border border-white/30 bg-black/30 backdrop-blur-sm text-white px-6 py-3 rounded-full font-black uppercase text-xs tracking-wider hover:bg-white/10 transition">
            Ver Line-up
          </button>
        </div>
      </div>

      {/* Indicadores do Slide */}
      <div className="absolute bottom-6 right-8 flex gap-2 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-1.5 transition-all rounded-full ${
              idx === i ? "w-8 bg-primary" : "w-4 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}