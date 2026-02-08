import { useEffect, useMemo, useState } from "react";
import Navigation from "../components/Navigation.jsx";
import LanguageModal from "../components/LanguageModal.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

function AppLayout({ children }) {
  const { needsSelection, t } = useLanguage();
  const [languageOpen, setLanguageOpen] = useState(false);
  const [installEvent, setInstallEvent] = useState(null);
  const [installVisible, setInstallVisible] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
    const hasPrompted = localStorage.getItem("contact_taxi_pwa_prompted") === "true";
    if (isStandalone || hasPrompted) {
      setInstallVisible(false);
      return;
    }

    const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    const handleBeforeInstall = (event) => {
      event.preventDefault();
      setInstallEvent(event);
      setInstallVisible(isMobile);
    };

    const handleInstalled = () => {
      localStorage.setItem("contact_taxi_pwa_prompted", "true");
      setInstallVisible(false);
      setInstallEvent(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const installLabel = useMemo(() => t.addToHomeScreen || "Add to Home Screen", [t]);

  const handleInstallClick = async () => {
    if (!installEvent) return;
    installEvent.prompt();
    localStorage.setItem("contact_taxi_pwa_prompted", "true");
    try {
      await installEvent.userChoice;
    } finally {
      setInstallVisible(false);
      setInstallEvent(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <div className="pt-2 lg:pt-6">{children}</div>
      <div className="fixed right-4 top-4 z-40 flex items-center gap-2">
        {installVisible ? (
          <button
            type="button"
            onClick={handleInstallClick}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-ink shadow-soft"
            aria-label={installLabel}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-base">
              +
            </span>
            <span>{installLabel}</span>
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => setLanguageOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-lg shadow-soft"
          aria-label="Language"
        >
          ??
        </button>
      </div>
      <LanguageModal
        isOpen={languageOpen || needsSelection}
        onClose={() => setLanguageOpen(false)}
      />
    </div>
  );
}

export default AppLayout;
