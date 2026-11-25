// components/seo/json-ld.tsx
export default function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Schéma du Site Web
      {
        "@type": "WebSite",
        "@id": "https://www.fvsoft1963.com/#website",
        "url": "https://www.fvsoft1963.com",
        "name": "fvsoft1963",
        "description": "Portfolio et services d'ingénierie web moderne, Next.js et architectures Serverless / Edge.",
        "inLanguage": "fr-FR",
        "publisher": {
          "@id": "https://www.fvsoft1963.com/#person"
        }
      },

      // 2. Schéma de la Personne (Auteur / Développeur)
      {
        "@type": "Person",
        "@id": "https://www.fvsoft1963.com/#person",
        "name": "François Vauchot",
        "url": "https://www.fvsoft1963.com",
        "jobTitle": "Développeur Informatique Full-Stack",
        "description": "Développeur web spécialisé dans les architectures Next.js, React et les déploiements Edge / Cloudflare.",
        "sameAs": [
          "https://linkedin.com/in/françois-vauchot-2781472b9",
          "https://github.com/zura2612"
        ],
         "knowsAbout": [
          "Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "Cloudflare Workers",
          "Architectures Serverless & Edge", "Optimisation Core Web Vitals & Web Performance", "SEO Technique & AI-Readiness"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "Prestations & Développement",
          "url": "https://www.fvsoft1963.com/contact",
          "availableLanguage": ["French", "English"]
        }
      },

      // 3. Schéma de l'Activité Professionnelle & Services
      {
        "@type": "ProfessionalService",
        "@id": "https://www.fvsoft1963.com/#service",
        "name": "fvsoft1963 - Ingénierie & Développement Web",
        "url": "https://www.fvsoft1963.com",
        "image": "https://www.fvsoft1963.com/images/og-preview.png",
        "founder": {
          "@id": "https://www.fvsoft1963.com/#person"
        },
        "priceRange": "$$",
        "areaServed": {
          "@type": "Country",
          "name": "France"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Services de développement web",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Développement Next.js & React sur-mesure",
                "description": "Conception et refonte d'applications web modernes, rapides et optimisées SEO."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Architecture Serverless & Cloudflare Edge",
                "description": "Mise en place de Workers Cloudflare, optimisation des performances et sécurisation de proxy Edge."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Audit de performance & Core Web Vitals",
                "description": "Diagnostic complet de vitesse, allègement des bundles JavaScript et respect des standards web."
              }
            }
          ]
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}