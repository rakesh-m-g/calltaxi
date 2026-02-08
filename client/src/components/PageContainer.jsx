function PageContainer({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 pb-24 pt-6 lg:pb-10 lg:pt-10 ${className}`}>
      {children}
    </div>
  );
}

export default PageContainer;
