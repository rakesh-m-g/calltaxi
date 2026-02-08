const LOCATION_STORAGE_KEY = "contact_taxi_last_location";

export const saveLastLocation = ({ placeName, latitude, longitude, radius }) => {
  try {
    localStorage.setItem(
      LOCATION_STORAGE_KEY,
      JSON.stringify({ placeName, latitude, longitude, radius })
    );
  } catch {
    return;
  }
};

export const loadLastLocation = () => {
  try {
    const stored = localStorage.getItem(LOCATION_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};
