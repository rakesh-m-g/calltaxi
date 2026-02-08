import Card from "../components/Card.jsx";
import PageContainer from "../components/PageContainer.jsx";
import Seo from "../components/Seo.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { APP_NAME } from "../config/appConfig.js";
import { buildStructuredData } from "../utils/structuredData.js";

function Faq() {
  const { t } = useLanguage();
  const title = `${t.faqTitle} | ${APP_NAME}`;
  const description = `Answers about finding and calling nearby drivers on ${APP_NAME}.`;

  return (
    <PageContainer className="space-y-6">
      <Seo
        title={title}
        description={description}
        structuredData={buildStructuredData({ pagePath: "/faq", description })}
      />

      <Card>
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-ink">{APP_NAME}</h1>
          <h2 className="text-lg font-semibold text-ink">{t.faqTitle}</h2>
          <p className="text-sm text-muted">{t.faqSubtitle}</p>
        </header>

        <div className="mt-6 space-y-5 text-sm text-ink">
          <section className="space-y-2">
            <h3 className="text-base font-semibold text-ink">{t.faqQ1}</h3>
            <p className="text-sm text-muted">{t.faqA1}</p>
          </section>
          <section className="space-y-2">
            <h3 className="text-base font-semibold text-ink">{t.faqQ2}</h3>
            <p className="text-sm text-muted">{t.faqA2}</p>
          </section>
          <section className="space-y-2">
            <h3 className="text-base font-semibold text-ink">{t.faqQ3}</h3>
            <p className="text-sm text-muted">{t.faqA3}</p>
          </section>
          <section className="space-y-2">
            <h3 className="text-base font-semibold text-ink">{t.faqQ4}</h3>
            <p className="text-sm text-muted">{t.faqA4}</p>
          </section>
        </div>
      </Card>
    </PageContainer>
  );
}

export default Faq;
