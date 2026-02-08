import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

const options = [
  { key: "en", label: "English" },
  { key: "ml", label: "മലയാളം" },
  { key: "ta", label: "தமிழ்" }
];

function LanguageModal({ isOpen, onClose }) {
  const { t, setLanguage } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelect = (key) => {
    setLanguage(key);
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-soft">
        <h2 className="text-lg font-semibold text-ink">{t.chooseLanguage}</h2>
        <div className="mt-4 grid gap-3">
          {options.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => handleSelect(option.key)}
              className="rounded-2xl border border-slate-200 px-4 py-3 text-left text-sm font-semibold text-ink transition hover:bg-slate-50"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LanguageModal;
