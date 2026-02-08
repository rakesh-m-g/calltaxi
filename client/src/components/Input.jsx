function Input({ label, type = "text", className = "", ...props }) {
  return (
    <label className="flex w-full flex-col gap-2 text-sm font-medium text-ink">
      {label}
      <input
        type={type}
        className={`w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 ${className}`}
        {...props}
      />
    </label>
  );
}

export default Input;
