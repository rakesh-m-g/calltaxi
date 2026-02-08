function Card({ title, description, className = "", children }) {
  return (
    <div className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-soft ${className}`}>
      {title ? <h3 className="text-lg font-semibold text-ink">{title}</h3> : null}
      {description ? <p className="mt-2 text-sm text-muted">{description}</p> : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}

export default Card;
