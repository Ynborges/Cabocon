import { useState } from "react";
import { Accessibility, HandMetal, HelpCircle, ScanFace, X } from "lucide-react";

export function FloatingWidgets() {
  const [a11yOpen, setA11yOpen] = useState(false);

  return (
    <>
      {/* Accessibility floating sidebar */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-1">
        <button
          aria-label="Navegação por face"
          className="size-12 bg-a11y rounded-l-lg flex items-center justify-center shadow-xl text-white hover:-translate-x-1 transition-transform"
        >
          <ScanFace className="size-5" />
        </button>
        <button
          aria-label="Tradução em Libras"
          className="size-12 bg-a11y rounded-l-lg flex items-center justify-center shadow-xl text-white hover:-translate-x-1 transition-transform"
        >
          <HandMetal className="size-5" />
        </button>
        <button
          aria-label="Acessibilidade (Alt+P)"
          onClick={() => setA11yOpen((v) => !v)}
          className="size-12 bg-a11y rounded-l-lg flex items-center justify-center shadow-xl text-white hover:-translate-x-1 transition-transform"
        >
          <Accessibility className="size-5" />
        </button>
      </div>

      {a11yOpen && (
        <div className="fixed right-16 top-1/2 -translate-y-1/2 z-50 w-64 bg-card border border-border rounded-lg p-4 shadow-2xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold uppercase text-xs tracking-widest">Acessibilidade</h3>
            <button aria-label="Fechar" onClick={() => setA11yOpen(false)}>
              <X className="size-4" />
            </button>
          </div>
          <ul className="space-y-2 text-sm">
            <li><button className="w-full text-left hover:text-primary">Alto contraste</button></li>
            <li><button className="w-full text-left hover:text-primary">Aumentar fonte</button></li>
            <li><button className="w-full text-left hover:text-primary">Reduzir fonte</button></li>
            <li><button className="w-full text-left hover:text-primary">Modo leitura</button></li>
          </ul>
        </div>
      )}

      {/* Help button */}
      <button
        aria-label="Ajuda"
        className="fixed bottom-24 right-6 size-14 bg-help rounded-full shadow-2xl shadow-help/30 flex items-center justify-center text-white hover:scale-110 transition-transform z-40"
      >
        <HelpCircle className="size-6" />
      </button>
    </>
  );
}
