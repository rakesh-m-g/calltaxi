import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const STORAGE_KEY = "driverAuth";
const LEGACY_KEYS = ["contact_taxi_driver_auth", "contact_taxi_driver_profile_cache"];

const DriverAuthContext = createContext(null);

const parseStoredAuth = (stored) => {
  try {
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object") return null;
    if (parsed.isAuthenticated !== true) return null;
    if (!parsed.driver || typeof parsed.driver !== "object") return null;
    if (typeof parsed.driver.googleId !== "string" || !parsed.driver.googleId.trim()) return null;
    return parsed;
  } catch {
    return null;
  }
};

export function DriverAuthProvider({ children }) {
  const [driver, setDriver] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const authRef = useRef(false);

  useEffect(() => {
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = parseStoredAuth(stored);

    if (parsed?.driver) {
      authRef.current = true;
      setDriver(parsed.driver);
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      authRef.current = false;
      setDriver(null);
      setIsAuthenticated(false);
    }

    setIsLoading(false);
  }, []);

  const signIn = useCallback((driverData) => {
    authRef.current = true;
    setDriver(driverData);
    setIsAuthenticated(true);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ isAuthenticated: true, driver: driverData })
    );
  }, []);

  const updateDriver = useCallback(
    (updates) => {
      if (!authRef.current) return;
      setDriver((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, ...updates };
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ isAuthenticated: true, driver: updated })
        );
        return updated;
      });
    },
    []
  );

  const signOut = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
    authRef.current = false;
    setIsAuthenticated(false);
    setDriver(null);
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated, driver, isLoading, signIn, signOut, updateDriver }),
    [driver, isAuthenticated, isLoading, signIn, signOut, updateDriver]
  );

  return <DriverAuthContext.Provider value={value}>{children}</DriverAuthContext.Provider>;
}

export function useDriverAuth() {
  const context = useContext(DriverAuthContext);
  if (!context) {
    throw new Error("useDriverAuth must be used within DriverAuthProvider");
  }
  return context;
}
