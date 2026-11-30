import { Link } from "react-router-dom";

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <nav className="navbar">
      <h1>🚗 Car Manager</h1>
      <div className="nav-links">
        <Link to="/">Mes voitures</Link>
        <Link to="/add">Ajouter</Link>
        <button className="btn-icon" onClick={onToggleTheme} title="Changer le thème">
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}