import { useState } from "react";
import { Link } from "react-router-dom";
import { Car, CheckCircle2, AlertTriangle, Clock, Plus, Search } from "lucide-react";
import { useCars } from "../context/CarContext";
import { useRental } from "../context/RentalContext";
import { useAuth } from "../context/AuthContext";
import CarCard from "../components/CarCard";
import { getCarAlerts, getWorstLevel } from "../utils/alerts";

export default function Home() {
  const { cars } = useCars();
  const { rentals } = useRental();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [filter, setFilter] = useState("all");

  const levelOf = (c) => getWorstLevel(getCarAlerts(c));
  const rentable = cars.filter((c) => c.pricePerDay > 0).length;
  const late = cars.filter((c) => levelOf(c) === "red").length;
  const pending = rentals.filter((r) => r.status === "pending").length;

  const filtered = cars
    .filter((c) => `${c.brand} ${c.model} ${c.plate}`.toLowerCase().includes(search.toLowerCase()))
    .filter((c) => {
      if (filter === "rentable") return c.pricePerDay > 0;
      if (filter === "alert") return ["red", "orange"].includes(levelOf(c));
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "brand") return a.brand.localeCompare(b.brand);
      if (sortBy === "mileage") return b.mileage - a.mileage;
      return b.id.localeCompare(a.id);
    });

  return (
    <div>
      <section className="hero">
        <div>
          <p className="hero-small">Bonjour 👋</p>
          <h2>{user.agencyName || user.name}</h2>
          <p className="hero-text">
            Gérez votre flotte, suivez l'entretien et répondez aux demandes de location.
          </p>
        </div>
        <Link to="/add" className="btn hero-btn"><Plus size={16} /> Ajouter une voiture</Link>
      </section>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-icon blue"><Car size={22} /></div>
          <div><p className="stat-label">Voitures</p><p className="stat-value">{cars.length}</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><CheckCircle2 size={22} /></div>
          <div><p className="stat-label">Louables</p><p className="stat-value">{rentable}</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red"><AlertTriangle size={22} /></div>
          <div><p className="stat-label">En retard</p><p className="stat-value">{late}</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><Clock size={22} /></div>
          <div><p className="stat-label">Demandes</p><p className="stat-value">{pending}</p></div>
        </div>
      </div>

      {cars.length === 0 ? (
        <div className="empty card">
          <Car size={48} color="#3b82f6" />
          <h3>Votre flotte est vide</h3>
          <p className="muted">Ajoutez votre première voiture avec une photo et un prix.</p>
          <Link to="/add" className="btn">Ajouter une voiture</Link>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <div className="search-box">
              <Search size={16} />
              <input
                placeholder="Rechercher (marque, modèle, plaque)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="recent">Plus récentes</option>
              <option value="brand">Marque (A-Z)</option>
              <option value="mileage">Kilométrage</option>
            </select>
          </div>

          <div className="tabs">
            {[
              ["all", "Toutes"],
              ["rentable", "Louables"],
              ["alert", "À surveiller"],
            ].map(([key, label]) => (
              <button key={key} className={filter === key ? "tab active" : "tab"} onClick={() => setFilter(key)}>
                {label}
              </button>
            ))}
          </div>

          {filtered.length === 0 && <p className="muted">Aucun résultat.</p>}

          <div className="grid">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}