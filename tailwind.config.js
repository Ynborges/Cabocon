@import "tailwindcss" source(none);
@source "../src";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

/* Configuração de Tema do Tailwind v4 */
@theme {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);

  /* Mapeamento de Cores para as classes do Tailwind */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-help: var(--help);
  --color-a11y: var(--a11y);

  /* Cores Extras da Marca Onça-Pintada */
  --color-brand-dark: var(--brand-dark);
  --color-brand-medium: var(--brand-medium);
  --color-brand-light: var(--brand-light);

  /* Fontes Oficiais */
  --font-anton: "Anton", sans-serif;
  --font-display: "Outfit", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}

/* Definição de Variáveis CSS Nativas */
:root {
  --radius: 0.5rem;
  
  /* Paleta Onça Selvagem e Tons Terrosos */
  --background: #1A0F0B; 
  --foreground: #F0E0B2; 
  --surface: #5A2E1F;    
  --card: #744534;       
  --card-foreground: #FFFFFF;
  --popover: #5A2E1F;
  --popover-foreground: #F0E0B2;
  
  --primary: #C17A35;    
  --primary-foreground: #000000; 
  --accent: #D99A4A;     
  --accent-foreground: #000000;
  
  --brand-dark: #5A2E1F;   
  --brand-medium: #744534; 
  --brand-light: #F0E0B2;  
  
  --secondary: #744534;    
  --secondary-foreground: #F0E0B2;
  --muted: #5A2E1F;
  --muted-foreground: rgba(240, 224, 178, 0.6);
  --destructive: #991b1b;
  --destructive-foreground: #FFFFFF;
  --border: rgba(240, 224, 178, 0.12); 
  --input: rgba(240, 224, 178, 0.15);
  --ring: #C17A35;
  --help: #C17A35;
  --a11y: #744534;
}

.dark {
  --background: #1A0F0B;
  --foreground: #F0E0B2;
}

/* Estilos de Base */
@layer base {
  * {
    border-color: var(--color-border);
  }
  html, body {
    background-color: var(--color-background);
    color: var(--color-foreground);
    font-family: var(--font-display);
  }
}

/* Animações */
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.animate-marquee { animation: marquee 30s linear infinite; }