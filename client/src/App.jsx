import { BrowserRouter, Route, Routes } from "react-router-dom";
import AlertBanner from "./components/AlertBanner.jsx";
import { AlertProvider } from "./context/AlertContext.jsx";
import { DriverAuthProvider } from "./context/DriverAuthContext.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import AppLayout from "./layouts/AppLayout.jsx";
import Home from "./pages/Home.jsx";
import DriverResults from "./pages/DriverResults.jsx";
import DriverEditProfile from "./pages/DriverEditProfile.jsx";
import DriverProfile from "./pages/DriverProfile.jsx";
import DriverLogin from "./pages/DriverLogin.jsx";
import City from "./pages/City.jsx";
import Faq from "./pages/Faq.jsx";
import DriverRouteGuard from "./components/DriverRouteGuard.jsx";

function App() {
  return (
    <BrowserRouter>
      <AlertProvider>
        <DriverAuthProvider>
          <LanguageProvider>
            <AlertBanner />
            <AppLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/results" element={<DriverResults />} />
                <Route path="/city/:cityName" element={<City />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/driver/login" element={<DriverLogin />} />
                <Route
                  path="/driver/profile"
                  element={
                    <DriverRouteGuard>
                      <DriverEditProfile />
                    </DriverRouteGuard>
                  }
                />
                <Route
                  path="/driver/edit"
                  element={
                    <DriverRouteGuard>
                      <DriverEditProfile />
                    </DriverRouteGuard>
                  }
                />
                <Route
                  path="/driver"
                  element={
                    <DriverRouteGuard>
                      <DriverProfile />
                    </DriverRouteGuard>
                  }
                />
                <Route path="/login" element={<DriverLogin />} />
                <Route path="/register" element={<DriverLogin />} />
              </Routes>
            </AppLayout>
          </LanguageProvider>
        </DriverAuthProvider>
      </AlertProvider>
    </BrowserRouter>
  );
}

export default App;
