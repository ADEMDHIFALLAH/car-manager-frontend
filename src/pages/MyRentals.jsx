import { Link } from "react-router-dom";
import { useRental } from "../context/RentalContext";
import { STATUS } from "../utils/rental";

export default function MyRentals() {
  const { rentals, setStatus } = useRental();
  const mine = [...rentals].sort((a, b) => b.id.localeCompare(a.id));

  return (
    <div>
      <h2 className="page-title">Mes réservations</h2>

      {mine.length === 0 && (
        <p className="muted">
          Aucune réservation. <Link to="/">Voir les voitures</Link>
        </p>
      )}

      {mine.map((r) => (
        <div key={r.id} className="card" style={{ marginBottom: 12 }}>
          <div className="alert-row" style={{ borderBottom: "none", padding: 0 }}>
            <strong>{r.carName}</strong>
            <span className={`badge badge-${STATUS[r.status].level}`}>
              {STATUS[r.status].label}
            </span>
          </div>
          <p className="muted">
            Du {r.start} au {r.end} • {r.days} jour(s)
          </p>
          <p><strong>{r.total} DT</strong></p>

          {(r.status === "pending" || r.status === "confirmed") && (
            <button
              className="btn-danger"
              onClick={() => {
                if (window.confirm("Annuler cette réservation ?")) {
                  setStatus(r.id, "cancelled");
                }
              }}
            >
              Annuler
            </button>
          )}
        </div>
      ))}
    </div>
  );
}