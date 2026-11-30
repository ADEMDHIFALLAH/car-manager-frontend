import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import AddCar from "./pages/AddCar";
import EditCar from "./pages/EditCar";
import CarDetail from "./pages/CarDetail";
import Rentals from "./pages/Rentals";
import Catalog from "./pages/Catalog";
import ClientCarDetail from "./pages/ClientCarDetail";
import Booking from "./pages/Booking";
import MyRentals from "./pages/MyRentals";
import useLocalStorage from "./hooks/useLocalStorage";
import { useAuth } from "./context/AuthContext";

function AgencyRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/rentals" element={<Rentals />} />
      <Route path="/add" element={<AddCar />} />
      <Route path="/edit/:id" element={<EditCar />} />
      <Route path="/car/:id" element={<CarDetail />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function ClientRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Catalog />} />
      <Route path="/car-info/:id" element={<ClientCarDetail />} />
      <Route path="/rent/:id" element={<Booking />} />
      <Route path="/my-rentals" element={<MyRentals />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const { user } = useAuth();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  if (!user) return <Login />;

  return (
    <div className="app">
      <Sidebar theme={theme} onToggleTheme={toggleTheme} />
      <main className="content">
        {user.role === "agency" ? <AgencyRoutes /> : <ClientRoutes />}
      </main>
    </div>
  );
}