import {
  APP_NAME,
  AVAILABLE_LANGUAGES,
  DEFAULT_DESCRIPTION,
  SITE_URL
} from "../config/appConfig.js";

const normalizeArea = (areaServed) => {
  if (!areaServed) {
    return { "@type": "Country", name: "India" };
  }
  if (typeof areaServed === "string") {
    return { "@type": "Place", name: areaServed };
  }
  return areaServed;
};

export const buildStructuredData = ({ areaServed, pagePath = "/", description }) => {
  const url = new URL(pagePath, SITE_URL).toString();
  const area = normalizeArea(areaServed);
  const summary = description || DEFAULT_DESCRIPTION;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: APP_NAME,
        description: summary,
        url,
        serviceType: "Taxi and Auto Services",
        areaServed: area,
        availableLanguage: AVAILABLE_LANGUAGES
      },
      {
        "@type": "TransportationService",
        name: APP_NAME,
        serviceType: "Taxi and Auto Services",
        areaServed: area,
        availableLanguage: AVAILABLE_LANGUAGES,
        url
      }
    ]
  };
};
