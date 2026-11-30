import { NavLink } from "react-router-dom";
import {
  Car, LayoutDashboard, PlusCircle, Moon, Sun, CalendarCheck, Repeat,
} from "lucide-react";
import { useRental } from "../context/RentalContext";

export default function Sidebar({ theme, onToggleTheme }) {
  const { role, setRole, rentals } = useRental();
  const pending = rentals.filter((r) => r.status === "pending").length;
  const link = ({ isActive }) => (isActive ? "nav-item active" : "nav-item");

  return (
    <aside className="sidebar">
      <div className="logo">
        <Car size={26} />
        <span>Car Manager</span>
      </div>
      <p className="role-tag">
        {role === "company" ? "Espace agence" : "Espace client"}
      </p>

      <nav className="nav">
        {role === "company" ? (
          <>
            <NavLink to="/dashboard" className={link}>
              <LayoutDashboard size={20} />
              <span>Tableau de bord</span>
            </NavLink>
            <NavLink to="/" end className={link}>
              <Car size={20} />
              <span>Ma flotte</span>
            </NavLink>
            <NavLink to="/rentals" className={link}>
              <CalendarCheck size={20} />
              <span>Locations {pending > 0 && `(${pending})`}</span>
            </NavLink>
            <NavLink to="/add" className={link}>
              <PlusCircle size={20} />
              <span>Ajouter</span>
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/" end className={link}>
              <Car size={20} />
              <span>Voitures</span>
            </NavLink>
            <NavLink to="/my-rentals" className={link}>
              <CalendarCheck size={20} />
              <span>Mes réservations</span>
            </NavLink>
          </>
        )}
      </nav>

      <button className="theme-btn" onClick={() => setRole(null)}>
        <Repeat size={20} />
        <span>Changer de profil</span>
      </button>
      <button className="theme-btn" style={{ marginTop: 8 }} onClick={onToggleTheme}>
        {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        <span>{theme === "light" ? "Mode sombre" : "Mode clair"}</span>
      </button>
    </aside>
  );
}