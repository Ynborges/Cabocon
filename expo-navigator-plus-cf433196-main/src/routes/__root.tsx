import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        {/* Usando Anton no título de erro para manter a identidade do festival */}
        <h1 className="text-7xl font-anton text-foreground italic">404</h1>
        <p className="mt-2 text-sm text-muted-foreground">Página não encontrada.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-primary px-6 py-2.5 text-xs font-black uppercase tracking-wider text-primary-foreground hover:scale-105 transition-transform">
          Voltar para o Início
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-anton uppercase text-foreground">Algo deu errado</h1>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 rounded-full bg-primary px-6 py-2.5 text-xs font-black uppercase tracking-wider text-primary-foreground hover:scale-105 transition-transform"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CABO-CON XP 2026 — O Universo Geek do Norte" },
      { name: "description", content: "A experiência geek definitiva de Manaus. Conectando pessoas através de cultura pop, cosplay, games e animes no Teatro Gebes Medeiros." },
      
      { property: "og:title", content: "CABO-CON XP 2026 — O Universo Geek do Norte" },
      { property: "og:description", content: "A experiência geek definitiva de Manaus. Conectando pessoas através de cultura pop, cosplay, games e animes no Teatro Gebes Medeiros." },
      { property: "og:type", content: "website" },
      
      { name: "twitter:title", content: "CABO-CON XP 2026 — O Universo Geek do Norte" },
      { name: "twitter:description", content: "A experiência geek definitiva de Manaus. Conectando pessoas através de cultura pop, cosplay, games e animes no Teatro Gebes Medeiros." },
      { name: "twitter:card", content: "summary_large_image" },
      
      // Imagem de preview para redes sociais (Ex: WhatsApp, X/Twitter, Instagram)
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ffaee56a-3031-4abb-a28d-ae01e196f68f/id-preview-bc760470--13022f25-305c-4e10-ab19-a14da4443a04.lovable.app-1780679916028.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ffaee56a-3031-4abb-a28d-ae01e196f68f/id-preview-bc760470--13022f25-305c-4e10-ab19-a14da4443a04.lovable.app-1780679916028.png" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Importação oficial da fonte Anton inclusa no projeto */}
        <link href="https://fonts.googleapis.com/css2?family=Anton&family=Outfit:wght@400;700;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}