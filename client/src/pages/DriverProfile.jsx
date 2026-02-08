import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import PageContainer from "../components/PageContainer.jsx";
import Seo from "../components/Seo.jsx";
import { useAlert } from "../context/AlertContext.jsx";
import { useDriverAuth } from "../context/DriverAuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { api } from "../api/apiClient.js";
import { APP_NAME } from "../config/appConfig.js";

function DriverProfile() {
  const { driver, isAuthenticated, signOut, updateDriver } = useDriverAuth();
  const { showAlert } = useAlert();
  const { t, setLanguage, language } = useLanguage();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const profileData = useMemo(() => {
    if (!driver) return null;
    return {
      name: driver.name || "Driver",
      phone: driver.phone || "",
      vehicleNumber: driver.vehicleNumber || "",
      vehicleType: driver.vehicleType || "",
      placeName: driver.placeName || "",
      serviceRadius: driver.serviceRadius ? `${driver.serviceRadius} km` : ""
    };
  }, [driver]);

  const handleLogout = () => {
    signOut();
    showAlert("success", t.loggedOut);
    navigate("/");
  };

  const handleOnlineToggle = async () => {
    if (!driver?.googleId) return;
    const nextStatus = !driver.isOnline;
    try {
      const data = await api.updateDriverStatus({ googleId: driver.googleId, isOnline: nextStatus });
      updateDriver({ isOnline: data.isOnline });
      showAlert("success", data.isOnline ? t.nowOnline : t.nowOffline);
    } catch (error) {
      showAlert("error", error.message || t.statusUpdateFailed);
    }
  };

  useEffect(() => {
    if (!driver?.googleId) return;
    const fetchProfile = async () => {
      try {
        const data = await api.getDriverProfile(driver.googleId);
        updateDriver({
          name: data.name || driver.name,
          email: data.email || driver.email,
          photo: data.photo || driver.photo,
          phone: data.phone,
          vehicleNumber: data.vehicleNumber,
          vehicleType: data.vehicleType,
          placeName: data.placeName,
          serviceRadius: data.serviceRadius,
          isOnline: Boolean(data.isOnline),
          profileComplete: Boolean(data.profileComplete)
        });
      } catch (error) {
        showAlert("error", error.message || t.profileLoadFailed);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [driver, updateDriver, showAlert]);

  if (!isAuthenticated || !driver) {
    return (
      <PageContainer className="flex min-h-[calc(100vh-140px)] items-center justify-center">
        <Seo title={`${APP_NAME} Driver Profile`} description="" noIndex />
        <div className="w-full max-w-md text-center">
          <p className="text-sm text-muted">{t.redirectingLogin}</p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="flex min-h-[calc(100vh-140px)] items-center justify-center">
      <Seo title={`${APP_NAME} Driver Profile`} description="" noIndex />
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-ink">{t.driverProfile}</h1>
            <p className="mt-1 text-sm text-muted">{t.driverIdCard}</p>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-lg text-ink shadow-sm"
            >
              ⋮
            </button>
            {menuOpen ? (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">
                <div className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-ink hover:bg-slate-50">
                  <span>{driver.isOnline ? t.online : t.offline}</span>
                  <button
                    type="button"
                    onClick={handleOnlineToggle}
                    className={`relative h-6 w-11 rounded-full transition ${
                      driver.isOnline ? "bg-emerald-500" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition ${
                        driver.isOnline ? "left-5" : "left-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-2 rounded-xl px-3 py-2 text-sm text-ink">
                  <div className="mb-2 text-xs text-muted">{t.language}</div>
                  <div className="grid gap-2">
                    {[
                      { key: "en", label: "English" },
                      { key: "ml", label: "മലയാളം" },
                      { key: "ta", label: "தமிழ்" }
                    ].map((option) => (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => setLanguage(option.key)}
                        className={`rounded-lg px-3 py-2 text-left text-xs transition ${
                          language === option.key
                            ? "bg-slate-900 text-white"
                            : "bg-slate-100 text-ink"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setConfirmOpen(true);
                  }}
                  className="mt-2 w-full rounded-xl px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"
                >
                  {t.logout}
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <Card className="shadow-soft">
          {isLoading ? (
            <div className="text-sm text-muted">{t.loadingProfile}</div>
          ) : (
            <>
              <div className="flex items-center gap-4">
                {driver.photo ? (
                  <div className="relative">
                    <img src={driver.photo} alt="Driver" className="h-16 w-16 rounded-2xl" />
                    <span
                      className={`absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white ${
                        driver.isOnline ? "bg-emerald-500" : "bg-rose-500"
                      }`}
                    />
                  </div>
                ) : (
                  <div className="relative">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-xl font-semibold text-ink">
                      {profileData?.name?.[0] || "D"}
                    </div>
                    <span
                      className={`absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white ${
                        driver.isOnline ? "bg-emerald-500" : "bg-rose-500"
                      }`}
                    />
                  </div>
                )}
                <div>
                  <p className="text-lg font-semibold text-ink">{profileData?.name}</p>
                  <p className="text-xs text-muted">{driver.email || ""}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-ink">
                <div className="flex items-center justify-between">
                  <span className="text-muted">{t.phone}</span>
                  <span>{profileData?.phone || "-"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">{t.vehicle}</span>
                  <span>{profileData?.vehicleType || "-"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">{t.vehicleNumber}</span>
                  <span>{profileData?.vehicleNumber || "-"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">{t.serviceArea}</span>
                  <span>{profileData?.placeName || "-"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">{t.serviceRadius}</span>
                  <span>{profileData?.serviceRadius || "-"}</span>
                </div>
              </div>
            </>
          )}
        </Card>

        <Button className="w-full" onClick={() => navigate("/driver/edit")}>{t.editProfile}</Button>
      </div>

      {confirmOpen ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/40 px-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-ink">{t.logout}</h2>
            <p className="mt-2 text-sm text-muted">{t.logOutConfirm}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" className="w-full" onClick={() => setConfirmOpen(false)}>
                {t.cancel}
              </Button>
              <Button className="w-full" onClick={handleLogout}>
                {t.logout}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </PageContainer>
  );
}

export default DriverProfile;
