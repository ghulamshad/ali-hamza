import {
  siteName,
  siteDescription,
  expertName,
  expertTitle,
  defaultBaseUrl,
  linkedInUrl,
  faqItems,
} from "./seo-data";

export function getPersonJsonLd(baseUrl: string = defaultBaseUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: expertName,
    jobTitle: expertTitle,
    description: siteDescription,
    url: baseUrl,
    sameAs: [linkedInUrl],
  };
}

export function getProfessionalServiceJsonLd(baseUrl: string = defaultBaseUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteName,
    description: siteDescription,
    url: baseUrl,
    provider: {
      "@type": "Person",
      name: expertName,
      jobTitle: expertTitle,
    },
    areaServed: "Worldwide",
    serviceType: [
      "Google Ads Audit",
      "Google Ads Campaign Setup",
      "Google Ads Management",
      "Google Ads Consultation",
    ],
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}
