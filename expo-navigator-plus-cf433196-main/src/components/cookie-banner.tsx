import { useEffect, useState } from "react";

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("cookie-ok")) {
      setOpen(true);
    }
  }, []);

  if (!open) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-black/95 backdrop-blur-md border-t border-white/10 px-6 py-4 z-[60]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-white/60">
          Utilizamos cookies para melhorar sua experiência. Ao continuar você concorda com nossa{" "}
          <a href="#" className="underline text-white hover:text-primary">Política de Privacidade</a>.
        </p>
        <button
          onClick={() => {
            localStorage.setItem("cookie-ok", "1");
            setOpen(false);
          }}
          className="bg-white text-black px-8 py-2 rounded font-black text-xs uppercase tracking-wider hover:bg-primary transition-colors"
        >
          Concordo
        </button>
      </div>
    </div>
  );
}
