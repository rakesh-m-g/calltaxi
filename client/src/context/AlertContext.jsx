import { createContext, useCallback, useContext, useMemo, useState } from "react";

const AlertContext = createContext(null);

const DEFAULT_DURATION = 3500;

export function AlertProvider({ children }) {
  const [alert, setAlert] = useState(null);

  const showAlert = useCallback((type, message, field) => {
    setAlert({ type, message, field });
    window.clearTimeout(showAlert._timer);
    showAlert._timer = window.setTimeout(() => {
      setAlert(null);
    }, DEFAULT_DURATION);
  }, []);

  const dismissAlert = useCallback(() => {
    setAlert(null);
  }, []);

  const value = useMemo(
    () => ({ alert, showAlert, dismissAlert }),
    [alert, showAlert, dismissAlert]
  );

  return <AlertContext.Provider value={value}>{children}</AlertContext.Provider>;
}

export function useAlert() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used within AlertProvider");
  }
  return context;
}
