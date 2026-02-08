function Button({ variant = "primary", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 disabled:cursor-not-allowed disabled:opacity-60";
  const styles = {
    primary: "bg-ink text-white shadow-sm hover:bg-slate-900",
    secondary: "bg-soft text-ink hover:bg-slate-200"
  };

  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />;
}

export default Button;
