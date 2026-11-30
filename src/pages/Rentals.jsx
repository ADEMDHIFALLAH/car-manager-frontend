import { useState } from "react";
import { Clock, Key, Wallet } from "lucide-react";
import { useRental } from "../context/RentalContext";
import { STATUS } from "../utils/rental";

const FILTERS = ["all", "pending", "confirmed", "active", "returned", "rejected", "cancelled"];

export default function Rentals() {
  const { rentals, setStatus } = useRental();
  const [filter, setFilter] = useState("all");

  const list = rentals
    .filter((r) => filter === "all" || r.status === filter)
    .sort((a, b) => b.id - a.id);

  const pending = rentals.filter((r) => r.status === "pending").length;
  const active = rentals.filter((r) => r.status === "active").length;
  const revenue = rentals
    .filter((r) => ["confirmed", "active", "returned"].includes(r.status))
    .reduce((sum, r) => sum + r.total, 0);

  return (
    <div>
      <h2 className="page-title">Locations</h2>

      <div className="stats">
        <div className="stat-card">
          <div className="stat-icon red"><Clock size={22} /></div>
          <div>
            <p className="stat-label">En attente</p>
            <p className="stat-value">{pending}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue"><Key size={22} /></div>
          <div>
            <p className="stat-label">En cours</p>
            <p className="stat-value">{active}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><Wallet size={22} /></div>
          <div>
            <p className="stat-label">Revenus</p>
            <p className="stat-value">{revenue} DT</p>
          </div>
        </div>
      </div>

      <div className="tabs">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={filter === f ? "tab active" : "tab"}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "Toutes" : STATUS[f].label}
          </button>
        ))}
      </div>

      {list.length === 0 && <p className="muted">Aucune location.</p>}

      {list.map((r) => (
        <div key={r.id} className="card" style={{ marginBottom: 12 }}>
          <div className="alert-row" style={{ borderBottom: "none", padding: 0 }}>
            <strong>{r.carName}</strong>
            <span className={`badge badge-${STATUS[r.status].level}`}>
              {STATUS[r.status].label}
            </span>
          </div>
          <p className="muted">
            {r.clientName} • {r.phone}
          </p>
          <p className="muted">
            Du {r.start} au {r.end} • {r.days} jour(s) • <strong>{r.total} DT</strong>
          </p>

          <div className="actions">
            {r.status === "pending" && (
              <>
                <button onClick={() => setStatus(r.id, "confirmed")}>Confirmer</button>
                <button className="btn-danger" onClick={() => setStatus(r.id, "rejected")}>Refuser</button>
              </>
            )}
            {r.status === "confirmed" && (
              <button onClick={() => setStatus(r.id, "active")}>Remise des clés</button>
            )}
            {r.status === "active" && (
              <button onClick={() => setStatus(r.id, "returned")}>Retour du véhicule</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}