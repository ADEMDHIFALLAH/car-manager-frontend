import { useState } from "react";
import { Link } from "react-router-dom";
import { Fuel, Settings2, Gauge, Search } from "lucide-react";
import { useCars } from "../context/CarContext";
import { useRental } from "../context/RentalContext";
import AlertBadge from "../components/AlertBadge";
import CarPhoto from "../components/CarPhoto";
import { getCarAlerts } from "../utils/alerts";
import { isCarFree, todayStr } from "../utils/rental";

export default function Catalog() {
  const { cars } = useCars();
  const { rentals } = useRental();
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [search, setSearch] = useState("");

  const datesOk = start && end && end > start;

  const rentable = cars
    .filter((c) => c.pricePerDay > 0)
    .filter((c) => `${c.brand} ${c.model}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <section className="hero">
        <div>
          <h2>Trouvez votre voiture</h2>
          <p className="hero-text">
            Consultez l'historique d'entretien complet avant de réserver.
          </p>
        </div>
      </section>

      <div className="toolbar">
        <div className="search-box">
          <Search size={16} />
          <input placeholder="Marque ou modèle" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <label className="field">
          Du
          <input type="date" min={todayStr()} value={start} onChange={(e) => setStart(e.target.value)} />
        </label>
        <label className="field">
          Au
          <input type="date" min={start || todayStr()} value={end} onChange={(e) => setEnd(e.target.value)} />
        </label>
      </div>

      {rentable.length === 0 && <p className="muted">Aucune voiture disponible pour le moment.</p>}

      <div className="grid">
        {rentable.map((car) => {
          const free = datesOk ? isCarFree(rentals, car.id, start, end) : true;
          const query = datesOk ? `?start=${start}&end=${end}` : "";
          const alerts = getCarAlerts(car);
          const urgent = alerts.filter((a) => a.status.level !== "green");

          return (
            <div key={car.id} className="card car-card">
              <div className="photo-wrap">
                <CarPhoto car={car} />
                <span className="price-tag">{car.pricePerDay} DT / jour</span>
              </div>

              <div className="car-body">
                <h3>{car.brand} {car.model} <small className="muted">{car.year}</small></h3>
                <p className="muted">{car.agencyName}</p>

                <div className="specs">
                  <span><Gauge size={14} /> {car.mileage} km</span>
                  <span><Fuel size={14} /> {car.fuel || "Essence"}</span>
                  <span><Settings2 size={14} /> {car.gearbox || "Manuelle"}</span>
                </div>

                <div className="alerts">
                  {alerts.length > 0 && urgent.length === 0 && (
                    <span className="badge badge-green">Entretien à jour</span>
                  )}
                  {urgent.map((a) => (
                    <p key={a.type}>
                      <small>{a.type}</small> <AlertBadge status={a.status} />
                    </p>
                  ))}
                </div>

                <div className="actions">
                  <Link to={`/car-info/${car.id}`} className="btn btn-secondary">Voir l'entretien</Link>
                  {free ? (
                    <Link to={`/rent/${car.id}${query}`} className="btn">Réserver</Link>
                  ) : (
                    <span className="badge badge-red">Indisponible</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}