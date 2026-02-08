const NOMINATIM_BASE = "https://nominatim.openstreetmap.org";

const fetchJson = async (url) => {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new Error("Unable to fetch location data.");
  }

  return response.json();
};

export const suggestPlaces = async (query, signal) => {
  const url = `${NOMINATIM_BASE}/search?format=json&q=${encodeURIComponent(
    query
  )}&addressdetails=1&limit=6`;
  const response = await fetch(url, {
    headers: {
      Accept: "application/json"
    },
    signal
  });

  if (response.status === 429) {
    throw new Error("Too many requests. Please slow down.");
  }

  if (!response.ok) {
    throw new Error("Unable to fetch place suggestions.");
  }

  return response.json();
};

export const forwardGeocode = async (query) => {
  const url = `${NOMINATIM_BASE}/search?format=json&q=${encodeURIComponent(query)}&addressdetails=1&limit=1`;
  const results = await fetchJson(url);
  if (!results.length) {
    throw new Error("No matching places found.");
  }

  const match = results[0];
  return {
    name: match.display_name,
    latitude: Number(match.lat),
    longitude: Number(match.lon)
  };
};

export const reverseGeocode = async (latitude, longitude) => {
  const url = `${NOMINATIM_BASE}/reverse?format=json&lat=${latitude}&lon=${longitude}`;
  const result = await fetchJson(url);
  if (!result.display_name) {
    throw new Error("Unable to resolve location name.");
  }

  return {
    name: result.display_name,
    latitude: Number(result.lat),
    longitude: Number(result.lon)
  };
};
