import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../api/apiClient.js";
import Card from "../components/Card.jsx";
import PageContainer from "../components/PageContainer.jsx";
import Seo from "../components/Seo.jsx";
import { useAlert } from "../context/AlertContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { APP_NAME, DEFAULT_DESCRIPTION } from "../config/appConfig.js";
import { buildStructuredData } from "../utils/structuredData.js";

function DriverResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const { t } = useLanguage();
  const [drivers, setDrivers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const state = location.state;
    if (!state || !state.coords || !state.radius) {
      showAlert("error", t.searchDetailsMissing);
      navigate("/");
      return;
    }

    const fetchDrivers = async () => {
      try {
        const data = await api.getNearbyDrivers({
          latitude: state.coords[0],
          longitude: state.coords[1],
          radius: state.radius,
          vehicleType: state.vehicleType || undefined
        });
        setDrivers(data.drivers || []);
      } catch (error) {
        setDrivers([]);
        showAlert("error", error.message || t.fetchDriversFailed);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDrivers();
  }, [location.state, navigate, showAlert]);

  const placeLabel = location.state?.placeName;
  const formatVehicleType = (value) => {
    if (!value) return "";
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  const buildShareMessage = (driver) => {
    const safePlace = placeLabel || t.yourArea || "your area";
    return `🚖 Taxi Details (Shared for safety)\n\nDriver Name: ${
      driver.name || "Driver"
    }\nVehicle Type: ${formatVehicleType(driver.vehicleType) || "-"}\nVehicle Number: ${
      driver.vehicleNumber || "-"
    }\nService Area: ${safePlace}\n\nBooked via: ${APP_NAME}`;
  };

  return (
    <PageContainer className="space-y-6">
      <Seo
        title={
          placeLabel
            ? `${APP_NAME} Drivers near ${placeLabel}`
            : `${APP_NAME} Nearby Drivers`
        }
        description={DEFAULT_DESCRIPTION}
        noIndex
        structuredData={buildStructuredData({ pagePath: "/results" })}
      />
      <Card
        title={t.availableDrivers}
        description={
          placeLabel
            ? `${t.nearbyDriversFor} ${placeLabel}.`
            : t.nearbyDriversDescription
        }
      >
        <div className="space-y-3">
          {isLoading ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-muted shadow-sm">
              {t.loadingDrivers}
            </div>
          ) : drivers.length ? (
            <div className="grid gap-3">
              {drivers.map((driver) => (
                <div
                  key={driver._id}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-soft sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    {driver.photo ? (
                      <img
                        src={driver.photo}
                        alt={driver.name || "Driver"}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          className="h-6 w-6"
                        >
                          <path d="M20 21a8 8 0 1 0-16 0" />
                          <circle cx="12" cy="8" r="4" />
                        </svg>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-ink">{driver.name}</p>
                      <p className="text-xs text-muted">
                        {formatVehicleType(driver.vehicleType)} • {driver.vehicleNumber}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 sm:mt-0">
                    <a
                      href={`tel:${driver.phone}`}
                      className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-ink transition hover:bg-slate-100"
                    >
                      {t.callDriver}
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(buildShareMessage(driver))}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t.shareWhatsApp}
                      className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                    >
                      {t.shareWhatsApp}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-muted shadow-sm">
              {t.noDrivers}
            </div>
          )}
        </div>
      </Card>
    </PageContainer>
  );
}

export default DriverResults;
