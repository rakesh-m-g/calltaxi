import { Navigate, useLocation } from "react-router-dom";
import PageContainer from "./PageContainer.jsx";
import { useDriverAuth } from "../context/DriverAuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

function DriverRouteGuard({ children }) {
  const { isAuthenticated, isLoading } = useDriverAuth();
  const { t } = useLanguage();
  const location = useLocation();

  if (isLoading) {
    return (
      <PageContainer className="flex min-h-[calc(100vh-140px)] items-center justify-center">
        <div className="text-sm text-muted">{t.checkingSession}</div>
      </PageContainer>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/driver/login" replace state={{ from: location }} />;
  }

  return children;
}

export default DriverRouteGuard;
