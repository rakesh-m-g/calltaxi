import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";
import PageContainer from "../components/PageContainer.jsx";
import Seo from "../components/Seo.jsx";
import PlaceAutocomplete from "../components/PlaceAutocomplete.jsx";
import RadiusChips from "../components/RadiusChips.jsx";
import { useAlert } from "../context/AlertContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { reverseGeocode } from "../api/geocoding.js";
import { loadLastLocation, saveLastLocation } from "../utils/locationStorage.js";
import { APP_NAME, DEFAULT_DESCRIPTION } from "../config/appConfig.js";
import { buildStructuredData } from "../utils/structuredData.js";

const vehicleTypes = [
  { value: "", label: "Any vehicle" },
  { value: "auto", label: "Auto" },
  { value: "taxi", label: "Taxi" },
  { value: "car", label: "Car" },
  { value: "bike", label: "Bike" }
];

function Home() {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const { t } = useLanguage();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [placeName, setPlaceName] = useState("");
  const [radius, setRadius] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaceLoading, setIsPlaceLoading] = useState(false);

  useEffect(() => {
    const last = loadLastLocation();
    if (last && last.latitude && last.longitude) {
      setSelectedLocation([Number(last.latitude), Number(last.longitude)]);
      setPlaceName(last.placeName || "");
      if (last.radius) {
        setRadius(String(last.radius));
      }
    }
  }, []);

  const canSearch = useMemo(() => {
    return Boolean(selectedLocation) && Boolean(radius);
  }, [selectedLocation, radius]);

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
          setSelectedLocation([data.latitude, data.longitude]);
          setPlaceName(data.name);
          saveLastLocation({
            placeName: data.name,
            latitude: data.latitude,
            longitude: data.longitude,
            radius: radius || ""
          });
        } catch (error) {
          setSelectedLocation([position.coords.latitude, position.coords.longitude]);
          setPlaceName("Current location");
          showAlert("warning", t.placeResolveFailed);
        } finally {
          setIsPlaceLoading(false);
        }
      },
      () => {
        const last = loadLastLocation();
        if (last && last.latitude && last.longitude) {
          setSelectedLocation([Number(last.latitude), Number(last.longitude)]);
          setPlaceName(last.placeName || "");
          if (last.radius) {
            setRadius(String(last.radius));
          }
        }
        setIsPlaceLoading(false);
        showAlert("error", t.locationPermissionRequired);
      }
    );
  };

  const handleSearch = () => {
    if (!selectedLocation || !radius) return;
    setIsLoading(true);
    saveLastLocation({
      placeName,
      latitude: selectedLocation[0],
      longitude: selectedLocation[1],
      radius
    });
    navigate("/results", {
      state: {
        coords: selectedLocation,
        radius,
        vehicleType,
        placeName
      }
    });
    setIsLoading(false);
  };

  const handlePlaceSelect = (suggestion) => {
    setPlaceName(suggestion.display_name);
    setSelectedLocation([Number(suggestion.lat), Number(suggestion.lon)]);
    saveLastLocation({
      placeName: suggestion.display_name,
      latitude: Number(suggestion.lat),
      longitude: Number(suggestion.lon),
      radius
    });
  };

  return (
    <PageContainer className="space-y-6">
      <Seo
        title={`${APP_NAME} Near You | Auto & Car Numbers in Your Area`}
        description={DEFAULT_DESCRIPTION}
        structuredData={buildStructuredData({ pagePath: "/" })}
      />
      <div className="space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-ink">{APP_NAME}</h1>
          <p className="text-sm text-muted">{t.homeTagline}</p>
        </header>
        <main className="space-y-6">
          <Card title={t.whereAreYou} description={t.locationSubtitle}>
            <div className="space-y-4">
              <Button
                className="w-full sm:w-auto"
                onClick={handleUseCurrentLocation}
                disabled={isPlaceLoading}
              >
                {isPlaceLoading ? t.locating : t.useCurrentLocation}
              </Button>

              <PlaceAutocomplete
                label={t.placeName}
                value={placeName}
                onChange={setPlaceName}
                onSelect={handlePlaceSelect}
                placeholder="Panamaram, Wayanad, Kerala"
              />

              <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
                {t.vehicleType}
                <select
                  value={vehicleType}
                  onChange={(event) => setVehicleType(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                >
                  {vehicleTypes.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
                {t.searchRadius}
                <RadiusChips value={radius} onChange={setRadius} />
              </label>

              <Button className="w-full sm:w-auto" onClick={handleSearch} disabled={!canSearch || isLoading}>
                {isLoading ? t.searching : t.searchDrivers}
              </Button>
            </div>
          </Card>
        </main>
      </div>
    </PageContainer>
  );
}

export default Home;
