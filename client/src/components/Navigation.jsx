import { NavLink } from "react-router-dom";
import { APP_NAME, APP_SHORT_NAME } from "../config/appConfig.js";
import { useLanguage } from "../context/LanguageContext.jsx";

function Navigation() {
  const { t } = useLanguage();
  const navItems = [
    { key: "home", label: t.navHome, to: "/", icon: HomeIcon },
    { key: "register", label: t.navDriver, to: "/driver/login", icon: UserPlusIcon }
  ];
  return (
    <>
      {/* Desktop top navigation */}
      <header className="sticky top-0 z-30 hidden border-b border-slate-200 bg-white/90 backdrop-blur lg:block">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink text-white">
              {APP_SHORT_NAME}
            </div>
            <span className="text-base font-semibold text-ink">{APP_NAME}</span>
          </div>
          <nav className="flex items-center gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? "bg-ink text-white" : "text-ink hover:bg-slate-100"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-around px-4 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.key} to={item.to}>
                {({ isActive }) => (
                  <span
                    className={`flex flex-col items-center gap-1 text-xs font-medium ${
                      isActive ? "text-ink" : "text-muted"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                        isActive ? "bg-soft text-ink" : "bg-transparent"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    {item.label}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </>
  );
}

function HomeIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5.5v-6h-3v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  );
}

function UserPlusIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M15 19c0-2.5-2.2-4.5-5-4.5S5 16.5 5 19" />
      <path d="M10 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
      <path d="M19 8v6" />
      <path d="M16 11h6" />
    </svg>
  );
}

function LockIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export default Navigation;
