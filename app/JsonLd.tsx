import {
  getPersonJsonLd,
  getProfessionalServiceJsonLd,
  getFaqJsonLd,
} from "./json-ld";
import { defaultBaseUrl } from "./seo-data";

export function JsonLd() {
  const baseUrl = defaultBaseUrl;
  const person = getPersonJsonLd(baseUrl);
  const service = getProfessionalServiceJsonLd(baseUrl);
  const faq = getFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
    </>
  );
}
