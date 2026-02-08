import { useEffect, useRef, useState } from "react";
import { suggestPlaces } from "../api/geocoding.js";
import { useAlert } from "../context/AlertContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

function PlaceAutocomplete({ label, value, onChange, onSelect, placeholder }) {
  const { showAlert } = useAlert();
  const { t } = useLanguage();
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!value.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    const controller = new AbortController();
    debounceRef.current = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const results = await suggestPlaces(value.trim(), controller.signal);
        setSuggestions(results);
        setShowSuggestions(true);
      } catch (error) {
        if (error.name !== "AbortError") {
          showAlert("error", error.message || t.placeNotFound);
        }
        setSuggestions([]);
        setShowSuggestions(false);
      } finally {
        setIsLoading(false);
      }
    }, 450);

    return () => {
      controller.abort();
      clearTimeout(debounceRef.current);
    };
  }, [value, showAlert]);

  return (
    <div ref={wrapperRef} className="relative space-y-2">
      <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
        {label}
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </label>

      {showSuggestions && suggestions.length ? (
        <div className="absolute left-0 right-0 top-[92px] z-20 max-h-56 overflow-auto rounded-2xl border border-slate-200 bg-white shadow-soft">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.place_id}
              type="button"
              onClick={() => onSelect(suggestion)}
              className="w-full px-4 py-3 text-left text-sm text-ink hover:bg-slate-50"
            >
              {suggestion.display_name}
            </button>
          ))}
        </div>
      ) : null}

      {isLoading ? <div className="text-xs text-muted">{t.searchingPlaces}</div> : null}
    </div>
  );
}

export default PlaceAutocomplete;
