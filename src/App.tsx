
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";

import DashboardPage from "./pages/Home/DashboardPage";

import AddPropertyPage from "./pages/Property/AddPropertyPage";
import PropertyPage from "./pages/Property/PropertyPage";

import SearchPage from "./pages/Search/SearchPage";

import ProfilePage from "./pages/Profile/ProfilePage";
import MyPropertiesPage from "./pages/Profile/MyPropertiesPage";
import ProfilePlaceholderPage from "./pages/Profile/ProfilePlaceholderPage";
import SettingsPage from "./pages/Profile/SettingsPage";
import ProfileMeetingsPage from "./pages/Profile/MeetingsPage";
import AgenciesPage from "./pages/Agencies/AgenciesPage";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import EditPropertyPage from "./pages/Property/EditPropertyPage";
import MessagesPage from "./pages/Profile/MessagesPage";
import EmailVerificationPage from "./pages/Auth/EmailVerificationPage";
import ForgotPasswordPage from "./pages/Auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/Auth/ResetPasswordPage";
// unutar Routes:


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Početna */}
          <Route path="/" element={<DashboardPage />} />

          {/* Autentifikacija */}
          <Route path="/prijava" element={<LoginPage />} />
          <Route path="/registracija" element={<RegisterPage />} />
          <Route path="/potvrda-email" element={<EmailVerificationPage />} />
          <Route path="/zaboravljena-lozinka" element={<ForgotPasswordPage />} />
          <Route path="/reset-lozinke" element={<ResetPasswordPage />} />

          {/* Pretraga */}
          <Route path="/pretraga" element={<SearchPage />} />

          {/* Nekretnine */}
          <Route path="/nekretnina/:id" element={<PropertyPage />} />
          <Route element={<ProtectedRoute />}>
            <Route
                  path="/dodaj-nekretninu"
                  element={<AddPropertyPage />}
              />
          </Route>
          <Route
            path="/izmeni-oglas/:propertyId"
            element={<EditPropertyPage />}
          />

          {/* Korisnički nalog */}
          <Route path="/moj-nalog" element={<ProfilePage />} />
          <Route path="/moje-nekretnine" element={<MyPropertiesPage />} />
          <Route path="/moji-sastanci" element={<ProfileMeetingsPage />} />

          {/* Ostale stranice naloga */}
          <Route
            path="/poruke"
            element={
              <MessagesPage />
            }
          />

          <Route
            path="/placanja"
            element={
              <ProfilePlaceholderPage
                title="Plaćanja"
                description="Pregled računa, uplata i istorije transakcija."
              />
            }
          />

          <Route
            path="/podrska"
            element={
              <ProfilePlaceholderPage
                title="Podrška"
                description="Pronađite odgovore ili kontaktirajte naš tim za podršku."
              />
            }
          />

          <Route path="/agencije" element={<AgenciesPage />} />

          <Route path="/podesavanja" element={<SettingsPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
