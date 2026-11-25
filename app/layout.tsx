// fichier app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import Header from "@/components/header";
import Footer from "@/components/footer";
import JsonLd from "@/components/seo/json-ld";

// MODIFICATION : Import du ChatProvider pour partager l'état d'ouverture du chatbot globalement
import { ChatProvider } from "@/components/chat-context";
// MODIFICATION : Import du composant ChatBot pour le rendre disponible sur toutes les pages du site
//import ChatBot from "@/components/chat-bot";
import dynamic from "next/dynamic";
const ChatBot = dynamic(() => import("@/components/chat-bot"));

const inter = { className: 'font-sans' }; // Utilise la font système

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#030712' }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fvsoft1963.com"),
  title: {
    default: "fvsoft1963 | Développeur Web & Full-Stack",
    template: "%s | fvsoft1963",
  },
  description: "Site vitrine et portfolio d'ingénierie logicielle. Conception d'applications web modernes sur Next.js et Cloudflare.",
// Ajout de l'auteur pour LinkedIn et les moteurs de recherche :
  authors: [{ name: "François Vauchot", url: "https://www.fvsoft1963.com" }],
  creator: "François Vauchot",
  publisher: "François Vauchot",
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },   // fallback IE/vieux Android
    ],
  },
  alternates: { canonical: "https://www.fvsoft1963.com/" },
  openGraph: {
    title: "fvsoft1963 | Développeur Web & Full-Stack",
    description: "Portfolio d'ingénierie logicielle et développement web. Conception d'applications modernes, ultra-rapides et sur-mesure avec Next.js et Cloudflare.",
    url: "https://www.fvsoft1963.com/",
    siteName: "fvsoft1963",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <JsonLd />
      </head>
      <body suppressHydrationWarning className={`${inter.className} min-h-screen flex flex-col bg-white dark:bg-gray-950 text-black dark:text-white antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* MODIFICATION : Enveloppement de la structure principale avec ChatProvider pour que le Header et le ChatBot partagent le même état */}
          <ChatProvider>
            <Header />
            
            <main className="flex-1 py-2 sm:py-4">{children}</main>
            
            <Footer />

            {/* Intégration globale des Toasts (Sonner) */}
            <Toaster position="top-right" duration={5000} richColors closeButton />
            
            {/* MODIFICATION : Rendu global du ChatBot en fin de body, flottant au-dessus de toutes les pages */}
            <ChatBot />
          </ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}