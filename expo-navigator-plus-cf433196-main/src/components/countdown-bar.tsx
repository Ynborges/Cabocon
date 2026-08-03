import { useEffect, useState } from "react";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  const s = Math.floor(ms / 1000);
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

// Alvo fixado exatamente para o primeiro dia do evento: 19 de Setembro de 2026 às 00:00:00
const TARGET_DATE = new Date("2026-09-19T00:00:00").getTime();

export function CountdownBar() {
  const [t, setT] = useState(() => diff(TARGET_DATE));

  useEffect(() => {
    const id = setInterval(() => setT(diff(TARGET_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  const Unit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center leading-none text-black">
      {/* Usando a fonte Anton nos números do contador para um visual robusto */}
      <span className="tabular-nums font-anton text-3xl md:text-4xl">{String(value).padStart(2, "0")}</span>
      <span className="text-[9px] uppercase tracking-wider font-bold opacity-70 mt-1">{label}</span>
    </div>
  );

  return (
    <div className="bg-primary py-4 relative border-b border-white/5 select-none">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
        
        {/* Texto exatamente como na imagem do layout, usando a fonte Anton[cite: 2] */}
        <span className="font-anton uppercase italic tracking-wide text-md md:text-xl text-black">
          O evento começa em:
        </span>

        {/* Bloco de contagem minimalista com cor preta diretamente sobre o fundo da barra */}
        <div className="flex gap-4 md:gap-5 items-center font-bold text-black">
          <Unit value={t.d} label="Dias" />
          <span className="text-black/40 text-2xl mb-4 font-sans">:</span>
          <Unit value={t.h} label="Horas" />
          <span className="text-black/40 text-2xl mb-4 font-sans">:</span>
          <Unit value={t.m} label="Minutos" />
          <span className="text-black/40 text-2xl mb-4 font-sans">:</span>
          <Unit value={t.s} label="Segundos" />
        </div>

        {/* Botão de Chamada correspondente ao layout da imagem */}
        <button className="bg-black text-white px-6 py-2.5 rounded-full font-black uppercase text-xs tracking-wider hover:scale-105 active:scale-95 transition-all shadow-md">
          Quero meu ingresso
        </button>

      </div>
    </div>
  );
}