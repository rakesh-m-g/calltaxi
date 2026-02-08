import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/apiClient.js";
import GoogleLoginButton from "../components/GoogleLoginButton.jsx";
import PageContainer from "../components/PageContainer.jsx";
import Seo from "../components/Seo.jsx";
import { useAlert } from "../context/AlertContext.jsx";
import { useDriverAuth } from "../context/DriverAuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { APP_NAME } from "../config/appConfig.js";

function DriverLogin() {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const { driver, isAuthenticated, isLoading, signIn } = useDriverAuth();
  const { t } = useLanguage();

  useEffect(() => {
    if (!isAuthenticated || !driver) return;
    if (driver.profileComplete) {
      navigate("/driver");
    } else {
      navigate("/driver/profile");
    }
  }, [driver, isAuthenticated, navigate]);

  const handleGoogleSuccess = async (idToken) => {
    try {
      const data = await api.googleLogin(idToken);
      const driverData = {
        driverId: data.driverId,
        googleId: data.googleId,
        name: data.name,
        email: data.email,
        photo: data.photo,
        profileComplete: data.profileComplete,
        isOnline: data.isOnline ?? false
      };
      signIn(driverData);
      showAlert("success", t.signedIn);
      if (data.profileComplete) {
        navigate("/driver");
      } else {
        navigate("/driver/profile");
      }
    } catch (error) {
      showAlert("error", error.message || t.googleLoginFailed);
    }
  };

  const handleGoogleError = (error) => {
    showAlert("error", error.message || t.googleLoginFailed);
  };

  if (isLoading) {
    return (
      <PageContainer className="flex min-h-[calc(100vh-140px)] items-center justify-center">
        <Seo title={`${APP_NAME} Driver Login`} description="" noIndex />
        <div className="w-full max-w-md text-center">
          <p className="text-sm text-muted">{t.checkingSession}</p>
        </div>
      </PageContainer>
    );
  }

  if (isAuthenticated && driver) {
    return (
      <PageContainer className="flex min-h-[calc(100vh-140px)] items-center justify-center">
        <Seo title={`${APP_NAME} Driver Login`} description="" noIndex />
        <div className="w-full max-w-md text-center">
          <h1 className="text-2xl font-semibold text-ink">{t.driverLoginTitle}</h1>
          <p className="mt-3 text-sm text-muted">{t.redirectingDriver}</p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="flex min-h-[calc(100vh-140px)] items-center justify-center">
      <Seo
        title={`${APP_NAME} Driver Login`}
        description="Driver sign-in with Google."
        noIndex
      />
      <div className="w-full max-w-md text-center">
        <h1 className="text-2xl font-semibold text-ink">{t.driverLoginTitle}</h1>
        <p className="mt-3 text-sm text-muted">{t.driverLoginSubtitle}</p>
        <div className="mt-6">
          <GoogleLoginButton onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
        </div>
      </div>
    </PageContainer>
  );
}

export default DriverLogin;
