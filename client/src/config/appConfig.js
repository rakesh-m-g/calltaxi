export const APP_NAME = import.meta.env.VITE_APP_NAME || "CallTaxi";

const extractShortName = (name) => {
  const caps = name.match(/[A-Z]/g);
  if (caps && caps.length >= 2) {
    return caps.slice(0, 2).join("");
  }
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

export const APP_SHORT_NAME = extractShortName(APP_NAME);

export const DEFAULT_DESCRIPTION = `Find nearby taxi, auto, and car drivers on ${APP_NAME}. Call directly. No booking fees.`;

export const SITE_URL = import.meta.env.VITE_SITE_URL || "https://calltaxi.app";

export const SHARE_MESSAGE = `Find taxi and auto drivers near you on ${APP_NAME}.`;

export const AVAILABLE_LANGUAGES = ["en", "ml", "ta"];

export const VEHICLE_TYPES_PUBLIC = ["Auto", "Taxi", "Car", "Bike"];

export const CITY_PAGES = [
  { slug: "kochi", name: "Kochi" },
  { slug: "thiruvananthapuram", name: "Thiruvananthapuram" },
  { slug: "kozhikode", name: "Kozhikode" },
  { slug: "thrissur", name: "Thrissur" },
  { slug: "chennai", name: "Chennai" },
  { slug: "coimbatore", name: "Coimbatore" },
  { slug: "bengaluru", name: "Bengaluru" },
  { slug: "hyderabad", name: "Hyderabad" }
];
