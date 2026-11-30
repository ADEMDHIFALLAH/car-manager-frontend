import { Link } from "react-router-dom";
import { Gauge, Fuel, Settings2, Pencil, Trash2 } from "lucide-react";
import { useCars } from "../context/CarContext";
import AlertBadge from "./AlertBadge";
import CarPhoto from "./CarPhoto";
import { getCarAlerts, getWorstLevel } from "../utils/alerts";

export default function CarCard({ car }) {
  const { deleteCar } = useCars();

  const alerts = getCarAlerts(car);
  const worst = getWorstLevel(alerts);
  const urgent = alerts.filter((a) => a.status.level !== "green");

  const handleDelete = async () => {
    if (window.confirm(`Supprimer ${car.brand} ${car.model} ?`)) {
      try {
        await deleteCar(car.id);
      } catch (e) {
        alert(e.message);
      }
    }
  };

  return (
    <div className={`card car-card ${worst ? `card-${worst}` : ""}`}>
      <div className="photo-wrap">
        <CarPhoto car={car} />
        {car.pricePerDay > 0 ? (
          <span className="price-tag">{car.pricePerDay} DT / jour</span>
        ) : (
          <span className="price-tag off">Non louable</span>
        )}
      </div>

      <div className="car-body">
        <h3>{car.brand} {car.model}</h3>
        <p className="muted">{car.year} • {car.plate}</p>

        <div className="specs">
          <span><Gauge size={14} /> {car.mileage} km</span>
          <span><Fuel size={14} /> {car.fuel || "Essence"}</span>
          <span><Settings2 size={14} /> {car.gearbox || "Manuelle"}</span>
        </div>

        <div className="alerts">
          {alerts.length === 0 && <small className="muted">Aucun suivi pour le moment</small>}
          {alerts.length > 0 && urgent.length === 0 && (
            <span className="badge badge-green">Tout est en ordre</span>
          )}
          {urgent.map((a) => (
            <p key={a.type}>
              <small>{a.type}</small> <AlertBadge status={a.status} />
            </p>
          ))}
        </div>

        <div className="actions">
          <Link to={`/car/${car.id}`} className="btn">Détails</Link>
          <Link to={`/edit/${car.id}`} className="btn btn-secondary"><Pencil size={14} /></Link>
          <button className="btn-danger" onClick={handleDelete} title="Supprimer">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}