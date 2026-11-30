import { useState } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { useCars } from "../context/CarContext";
import { useRental } from "../context/RentalContext";
import { daysBetween, todayStr } from "../utils/rental";

export default function Booking() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { cars } = useCars();
  const { addRental } = useRental();

  const [start, setStart] = useState(params.get("start") || todayStr());
  const [end, setEnd] = useState(params.get("end") || "");
  const [error, setError] = useState("");

  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div>
        <p>Voiture introuvable.</p>
        <Link to="/">← Retour</Link>
      </div>
    );
  }

  const days = end > start ? daysBetween(start, end) : 0;
  const total = days * car.pricePerDay;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await addRental({ carId: car.id, start, end });
      navigate("/my-rentals");
    } catch (err) {
      setError(err.message); // ex : "Voiture indisponible à ces dates"
    }
  };

  return (
    <div>
      <Link to="/">← Retour</Link>
      <h2 className="page-title" style={{ marginTop: 10 }}>
        Réserver {car.brand} {car.model}
      </h2>
      <p className="muted">Agence : {car.agencyName}</p>

      <form onSubmit={handleSubmit} className="form">
        <label className="field">
          Date de départ
          <input type="date" min={todayStr()} value={start} onChange={(e) => setStart(e.target.value)} required />
        </label>
        <label className="field">
          Date de retour
          <input type="date" min={start} value={end} onChange={(e) => setEnd(e.target.value)} required />
        </label>

        <div className="summary-box">
          {days > 0 ? (
            <>
              <p>{days} jour(s) × {car.pricePerDay} DT</p>
              <p className="price">Total : {total} DT</p>
            </>
          ) : (
            <p className="muted">Choisissez une date de retour après le départ.</p>
          )}
        </div>

        {error && <span className="badge badge-red">{error}</span>}

        <button type="submit" disabled={days <= 0}>Envoyer la demande</button>
      </form>
    </div>
  );
}