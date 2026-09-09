
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";
import DashboardPage from "./pages/Home/DashboardPage";
import AddPropertyPage from "./pages/Property/AddPropertyPage";
import ProfilePage from "./pages/Profile/ProfilePage";
import PropertyPage from "./pages/Property/PropertyPage";
import { AuthProvider } from "./context/AuthContext";
import SearchPage from "./pages/Search/SearchPage";


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/property/:id" element={<PropertyPage />} />
          <Route path="/add-property" element={<AddPropertyPage />} />
          <Route path="/search" element={<SearchPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;