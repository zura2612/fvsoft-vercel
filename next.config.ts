// fvsoft1963/next.config.ts
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === 'development';

const nextConfig: NextConfig = {
	/* config options here */
        async headers() {
          return [
            {
            source: "/:path*",
            headers: [
              { key: "Link", value: '<https://www.fvsoft1963.com/llms.txt>; rel="alternate"; type="text/markdown"', },
              // Securite -- en-tetes OWASP manquants (audit Phase 2)
// ATTENTION CSP : adapter connect-src / script-src si vous avez des API
// externes ou scripts tiers supplementaires. Tester d abord en mode :
// Content-Security-Policy-Report-Only avant activation en production.
// IMPORTANT Le CSP inclus est calibré pour Cloudflare Analytics (static.cloudflareinsights.com).
// Si votre formulaire de contact appelle une API externe (ex. Resend, Formspree, EmailJS…), il faudra ajouter son domaine dans connect-src.
// Testez d'abord avec Content-Security-Policy-Report-Only si vous avez des doutes.
              { key: "X-Frame-Options",        value: "SAMEORIGIN" },
              { key: "X-Content-Type-Options", value: "nosniff" },
              { key: "Referrer-Policy",        value: "strict-origin-when-cross-origin" },
              { key: "Permissions-Policy",     value: "camera=(), microphone=(), geolocation=()" },
              { key: "Content-Security-Policy",
                  value: [
                    "default-src 'self'",
// En mode DEV, 'unsafe-eval' est requis par React/Turbopack.
// En mode PROD, il est retiré pour une sécurité maximale
                  isDev
                    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: static.cloudflareinsights.com"
                    : "script-src 'self' 'unsafe-inline' static.cloudflareinsights.com",
// Autorise les blobs POUR LES WORKERS UNIQUEMENT (Dev et Prod)
                    "worker-src 'self' blob:",
                    "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "font-src 'self'",
                    "connect-src 'self' cloudflareinsights.com",
                    "frame-ancestors 'self'", "base-uri 'self'", "form-action 'self'"
                  ].join("; "),
                },
              ],
            },
          ];
        },

	experimental: {
          serverActions: { allowedOrigins: ['www.fvsoft1963.com', 'fvsoft1963.com'] },
          optimizePackageImports: ['lucide-react'],
        },

        images: { 
          qualities: [75, 85],
          deviceSizes: [640, 750, 828, 1080, 1200], //largeurs pour desktop
          imageSizes: [128, 256, 384], //largeurs pour mobile
        },
};

export default nextConfig;
