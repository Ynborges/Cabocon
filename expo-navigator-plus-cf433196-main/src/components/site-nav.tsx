import { ChevronDown, Menu } from "lucide-react";
import { Link } from "@tanstack/react-router";

const links: Array<{ label: string; to: string; hash?: string }> = [
  { label: "Atrações", to: "/", hash: "atracoes" },
  { label: "Competições", to: "/competicoes" }, 
  { label: "Quem Somos", to: "/quem-somos" },
  { label: "Motivos para ir", to: "/motivos-para-ir" },
  { label: "Patrocínio", to: "/parceiros-e-patrocinio" }, 
  { label: "Local", to: "/local" }, // <-- Corrigido aqui: Aponta para a nova página e removeu a hash antiga
];

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Lado Esquerdo: Logo & Navegação */}
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center">
            <img
              src="/CBCXP HORIZONTAL.png"
              alt="CABO-CON XP"
              className="h-20 w-auto object-contain hover:scale-105 transition-transform"
            />
          </Link>
          
          {/* Links para Desktop */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-[0.15em]">
            <button className="flex items-center gap-1 text-primary hover:opacity-80 transition-opacity">
              Ingressos <ChevronDown className="size-3" />
            </button>
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                hash={l.hash}
                className="text-white/70 hover:text-primary transition-colors"
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-primary" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Lado Direito: Badge Regional / Mobile Menu */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-white/5 border border-white/5 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/60">
            <span className="text-primary animate-pulse mr-1.5">●</span> Manaus / AM
          </div>

          {/* Botão Mobile Hamburger */}
          <button className="lg:hidden p-2 text-white/80 hover:text-white transition-colors" aria-label="Abrir Menu">
            <Menu className="size-5" />
          </button>
        </div>

      </div>
    </nav>
  );
}