import { Instagram, Youtube, Music2, Mail, Link2 } from "lucide-react";

const columns = [
  {
    title: "Universos",
    items: [
      "Arena Gamer",
      "Concurso Cosplay",
      "Atrações & Shows",
      "Concurso K-Pop",
      "Artist Alley",
    ],
  },
  {
    title: "Institucional",
    items: [
      "Quem Somos",
      "Teatro Gebes Medeiros",
      "Mídias e Divulgação",
      "Política de Privacidade",
    ],
  },
  {
    title: "Parcerias",
    items: [
      "Cotas de Patrocínio",
      "Contato Comercial",
      "Seja um Expositor",
      "FAQ",
    ],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram", url: "https://instagram.com/caboconxp" },
  { icon: Youtube, label: "YouTube", url: "https://youtube.com/@caboconxp" },
  { icon: Music2, label: "TikTok", url: "https://tiktok.com/@caboconxp" },
  { icon: Mail, label: "E-mail", url: "mailto:caboconxp@gmail.com" },
  { icon: Link2, label: "Links Oficiais", url: "https://linktr.ee/caboconxp" },
];

export function SiteFooter() {
  return (
    <footer className="bg-surface pt-20 pb-32 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Coluna de Branding e Localização */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="text-3xl font-anton tracking-wide italic text-white flex items-center">
              CABO<span className="text-primary">CON</span>
              <span className="text-primary-foreground bg-primary px-1.5 py-0.2 rounded not-italic text-xl font-bold ml-1.5 shadow-sm">XP</span>
            </div>
            
            <p className="text-white/60 text-sm max-w-xs leading-relaxed">
              O universo geek do Norte. Unindo cultura pop, tecnologia e a nossa identidade regional em uma experiência imersiva.
            </p>

            <div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Localização & Data</span>
              <p className="mt-2 text-white/80 font-bold uppercase tracking-wider text-xs leading-relaxed">
                Teatro Gebes Medeiros<br />
                Manaus — Amazonas<br />
                <span className="text-primary/90 font-medium normal-case">19 e 20 de Setembro de 2026</span>
              </p>
            </div>

            {/* Redes Sociais Oficiais da Cabo-Con */}
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="size-10 rounded-full border border-white/10 flex items-center justify-center text-white/80 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Mapeamento de Colunas Temáticas */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-primary font-bold uppercase mb-6 text-xs tracking-[0.2em]">{col.title}</h4>
              <ul className="space-y-3 text-sm text-white/60">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Rodapé Inferior */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-8">
          <div className="flex gap-4 items-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Realização</span>
            <div className="px-3 py-1 border border-white/10 rounded flex items-center justify-center text-[10px] text-white/40 font-mono font-bold uppercase tracking-wider">
              CBCXP
            </div>
            <div className="text-[10px] text-white/30 font-bold uppercase tracking-wider">
              (92) 99377-8318
            </div>
          </div>
          <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest text-center md:text-right">
            © 2026 CABO-CON XP Entertainment. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}