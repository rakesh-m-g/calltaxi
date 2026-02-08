const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const buildError = (payload, fallbackMessage = "Request failed.") => {
  if (payload && payload.error) {
    return {
      code: payload.error.code,
      message: payload.error.message || fallbackMessage,
      field: payload.error.field
    };
  }

  return {
    code: "INTERNAL_SERVER_ERROR",
    message: fallbackMessage
  };
};

const apiRequest = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || (payload && payload.success === false)) {
    throw buildError(payload, "Request failed.");
  }

  return payload?.data ?? payload;
};

export const api = {
  getNearbyDrivers: ({ latitude, longitude, radius, vehicleType }) => {
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      radius: String(radius)
    });

    if (vehicleType) {
      params.set("vehicleType", vehicleType);
    }

    return apiRequest(`/api/drivers/nearby?${params.toString()}`);
  },
  registerDriver: (payload) =>
    apiRequest("/api/drivers/register", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  googleLogin: (idToken) =>
    apiRequest("/api/auth/google", {
      method: "POST",
      body: JSON.stringify({ idToken })
    }),
  saveDriverProfile: (payload) =>
    apiRequest("/api/drivers/profile", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  updateDriverProfile: (payload) =>
    apiRequest("/api/drivers/profile", {
      method: "PUT",
      body: JSON.stringify(payload)
    }),
  getDriverProfile: (googleId) =>
    apiRequest(`/api/drivers/profile?googleId=${encodeURIComponent(googleId)}`),
  updateDriverStatus: (payload) =>
    apiRequest("/api/drivers/status", {
      method: "PUT",
      body: JSON.stringify(payload)
    })
};

export default apiRequest;
