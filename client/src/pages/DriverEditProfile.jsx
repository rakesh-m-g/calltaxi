import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/apiClient.js";
import { reverseGeocode } from "../api/geocoding.js";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import PageContainer from "../components/PageContainer.jsx";
import PlaceAutocomplete from "../components/PlaceAutocomplete.jsx";
import RadiusChips from "../components/RadiusChips.jsx";
import Seo from "../components/Seo.jsx";
import { useAlert } from "../context/AlertContext.jsx";
import { useDriverAuth } from "../context/DriverAuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { loadLastLocation, saveLastLocation } from "../utils/locationStorage.js";
import { APP_NAME } from "../config/appConfig.js";

const vehicleTypes = [
  { value: "auto", label: "Auto" },
  { value: "taxi", label: "Taxi" },
  { value: "car", label: "Car" },
  { value: "bike", label: "Bike" }
];

function DriverEditProfile() {
  const { showAlert } = useAlert();
  const { driver, isAuthenticated, updateDriver } = useDriverAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPlaceLoading, setIsPlaceLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    googleId: "",
    name: "",
    email: "",
    photo: "",
    phone: "",
    vehicleType: "auto",
    vehicleNumber: "",
    placeName: "",
    latitude: "",
    longitude: "",
    serviceRadius: ""
  });

  const canSubmit = useMemo(() => {
    return (
      formData.googleId &&
      formData.name &&
      formData.phone &&
      formData.vehicleType &&
      formData.vehicleNumber &&
      formData.latitude &&
      formData.longitude &&
      formData.serviceRadius
    );
  }, [formData]);

  useEffect(() => {
    if (!isAuthenticated || !driver?.googleId) {
      setIsLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const data = await api.getDriverProfile(driver.googleId);
        setFormData({
          googleId: data.googleId,
          name: data.name || driver.name || "",
          email: data.email || driver.email || "",
          photo: data.photo || driver.photo || "",
          phone: data.phone || "",
          vehicleType: data.vehicleType || "auto",
          vehicleNumber: data.vehicleNumber || "",
          placeName: data.placeName || "",
          latitude: data.location?.coordinates?.[1]?.toFixed(6) || "",
          longitude: data.location?.coordinates?.[0]?.toFixed(6) || "",
          serviceRadius: data.serviceRadius ? String(data.serviceRadius) : ""
        });
      } catch (error) {
        showAlert("error", error.message || t.profileLoadFailed);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [driver, isAuthenticated, showAlert]);

  useEffect(() => {
    const last = loadLastLocation();
    if (!formData.placeName && last?.placeName && last.latitude && last.longitude) {
      setFormData((prev) => ({
        ...prev,
        placeName: last.placeName,
        latitude: Number(last.latitude).toFixed(6),
        longitude: Number(last.longitude).toFixed(6),
        serviceRadius: prev.serviceRadius || String(last.radius || "")
      }));
    }
  }, [formData.placeName]);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      showAlert("error", t.locationNotSupported);
      return;
    }

    showAlert("warning", t.allowLocationAccess);
    setIsPlaceLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const data = await reverseGeocode(position.coords.latitude, position.coords.longitude);
          setFormData((prev) => ({
            ...prev,
            placeName: data.name,
            latitude: data.latitude.toFixed(6),
            longitude: data.longitude.toFixed(6)
          }));
          saveLastLocation({
            placeName: data.name,
            latitude: data.latitude,
            longitude: data.longitude,
            radius: formData.serviceRadius
          });
        } catch (error) {
          setFormData((prev) => ({
            ...prev,
            placeName: "Current location",
            latitude: position.coords.latitude.toFixed(6),
            longitude: position.coords.longitude.toFixed(6)
          }));
          showAlert("warning", t.placeResolveFailed);
        } finally {
          setIsPlaceLoading(false);
        }
      },
      () => {
        setIsPlaceLoading(false);
        showAlert("error", t.locationPermissionRequired);
      }
    );
  };

  const handlePlaceSelect = (suggestion) => {
    setFormData((prev) => ({
      ...prev,
      placeName: suggestion.display_name,
      latitude: Number(suggestion.lat).toFixed(6),
      longitude: Number(suggestion.lon).toFixed(6)
    }));
    saveLastLocation({
      placeName: suggestion.display_name,
      latitude: Number(suggestion.lat),
      longitude: Number(suggestion.lon),
      radius: formData.serviceRadius
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    setIsSubmitting(true);

    try {
      const payload = {
        googleId: formData.googleId,
        name: formData.name,
        email: formData.email,
        photo: formData.photo,
        phone: formData.phone,
        vehicleType: formData.vehicleType,
        vehicleNumber: formData.vehicleNumber,
        placeName: formData.placeName,
        latitude: Number(formData.latitude),
        longitude: Number(formData.longitude),
        serviceRadius: Number(formData.serviceRadius)
      };

      const saved = await api.updateDriverProfile(payload);
      updateDriver({
        driverId: saved._id,
        googleId: formData.googleId,
        name: formData.name,
        email: formData.email,
        photo: formData.photo,
        profileComplete: true,
        placeName: formData.placeName,
        serviceRadius: Number(formData.serviceRadius),
        phone: formData.phone,
        vehicleNumber: formData.vehicleNumber,
        vehicleType: formData.vehicleType
      });
      saveLastLocation({
        placeName: formData.placeName,
        latitude: formData.latitude,
        longitude: formData.longitude,
        radius: formData.serviceRadius
      });
      showAlert("success", t.profileUpdated);
      navigate("/driver");
    } catch (error) {
      const message = error.field ? `${error.message} (${error.field})` : error.message;
      showAlert("error", message || t.profileUpdateFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated || !driver) {
    return (
      <PageContainer className="flex min-h-[calc(100vh-140px)] items-center justify-center">
        <Seo title={`${APP_NAME} Driver Profile`} description="" noIndex />
        <div className="w-full max-w-md text-center">
          <h1 className="text-2xl font-semibold text-ink">{t.driverProfile}</h1>
          <p className="mt-3 text-sm text-muted">{t.redirectingLogin}</p>
          <Button className="mt-4" onClick={() => navigate("/driver/login")}>{t.goLogin}</Button>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="flex min-h-[calc(100vh-140px)] items-center justify-center">
      <Seo title={`${APP_NAME} Driver Profile`} description="" noIndex />
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-ink">{t.editProfileTitle}</h1>
          <p className="mt-2 text-sm text-muted">{t.editProfileSubtitle}</p>
        </div>

        <Card className="shadow-soft">
          {isLoading ? (
            <div className="text-sm text-muted">{t.loadingProfile}</div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-3">
                {formData.photo ? (
                  <img src={formData.photo} alt="Driver profile" className="h-12 w-12 rounded-full" />
                ) : null}
                <div>
                  <p className="text-sm font-semibold text-ink">{formData.name}</p>
                  <p className="text-xs text-muted">{formData.email}</p>
                </div>
              </div>

              <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
                {t.fullName}
                <input
                  type="text"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, name: event.target.value }))
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </label>

              <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
                {t.phone}
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, phone: event.target.value }))
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </label>

              <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
                {t.vehicleNumber}
                <input
                  type="text"
                  value={formData.vehicleNumber}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, vehicleNumber: event.target.value }))
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </label>

              <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
                {t.vehicleType}
                <select
                  value={formData.vehicleType}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, vehicleType: event.target.value }))
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  {vehicleTypes.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <Button
                className="w-full sm:w-auto"
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={isPlaceLoading}
              >
                {isPlaceLoading ? t.locating : t.useCurrentLocation}
              </Button>

              <PlaceAutocomplete
                label={t.placeName}
                value={formData.placeName}
                onChange={(value) => setFormData((prev) => ({ ...prev, placeName: value }))}
                onSelect={handlePlaceSelect}
                placeholder="Panamaram, Wayanad, Kerala"
              />

              <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
                {t.serviceRadius}
                <RadiusChips
                  value={formData.serviceRadius}
                  onChange={(value) => setFormData((prev) => ({ ...prev, serviceRadius: value }))}
                />
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="w-full sm:w-auto" type="submit" disabled={isSubmitting || !canSubmit}>
                  {isSubmitting ? t.saving : t.saveChanges}
                </Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </PageContainer>
  );
}

export default DriverEditProfile;
