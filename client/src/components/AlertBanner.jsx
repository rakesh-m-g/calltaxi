import { useAlert } from "../context/AlertContext.jsx";

const styles = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  error: "border-rose-200 bg-rose-50 text-rose-700",
  warning: "border-amber-200 bg-amber-50 text-amber-800"
};

function AlertBanner() {
  const { alert, dismissAlert } = useAlert();

  if (!alert) return null;

  return (
    <div className="fixed left-4 right-4 top-4 z-50 mx-auto max-w-2xl">
      <div
        className={`flex items-start justify-between gap-4 rounded-2xl border px-4 py-3 text-sm shadow-soft ${
          styles[alert.type] || styles.error
        }`}
      >
        <div>
          <p className="font-semibold capitalize">{alert.type}</p>
          <p className="mt-1 text-xs">{alert.message}</p>
        </div>
        <button
          onClick={dismissAlert}
          className="rounded-full px-3 py-1 text-xs font-semibold transition hover:bg-white/60"
          type="button"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default AlertBanner;
