import { useMemo } from "react";
import { useParams } from "react-router-dom";
import Card from "../components/Card.jsx";
import PageContainer from "../components/PageContainer.jsx";
import Seo from "../components/Seo.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { APP_NAME, CITY_PAGES, VEHICLE_TYPES_PUBLIC } from "../config/appConfig.js";
import { buildStructuredData } from "../utils/structuredData.js";

const titleCase = (value) =>
  value
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

function City() {
  const { cityName } = useParams();
  const { t } = useLanguage();

  const cityLabel = useMemo(() => {
    const match = CITY_PAGES.find((city) => city.slug === cityName);
    const fallback = cityName ? titleCase(cityName) : "Your City";
    return match ? match.name : fallback;
  }, [cityName]);

  const heading = t.cityTitle
    .replace("{city}", cityLabel)
    .replace("{appName}", APP_NAME);

  const description = t.cityDescription.replace("{city}", cityLabel);

  const metaTitle = `${APP_NAME} in ${cityLabel} | Auto & Car Numbers Near You`;
  const metaDescription = `Find taxi and auto numbers in ${cityLabel} on ${APP_NAME}. Call drivers directly without commission.`;

  return (
    <PageContainer className="space-y-6">
      <Seo
        title={metaTitle}
        description={metaDescription}
        structuredData={buildStructuredData({
          areaServed: { "@type": "City", name: cityLabel },
          pagePath: cityName ? `/city/${cityName}` : "/city",
          description: metaDescription
        })}
      />

      <Card>
        <div className="space-y-4 text-sm text-ink">
          <header className="space-y-2">
            <h1 className="text-2xl font-semibold text-ink">{heading}</h1>
            <p className="text-sm text-muted">{description}</p>
          </header>
          <p>{t.cityCallout.replace("{city}", cityLabel)}</p>
          <div>
            <h2 className="text-sm font-semibold text-ink">{t.availableVehicles}</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {VEHICLE_TYPES_PUBLIC.map((type) => (
                <li
                  key={type}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-ink"
                >
                  {type}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </PageContainer>
  );
}

export default City;
