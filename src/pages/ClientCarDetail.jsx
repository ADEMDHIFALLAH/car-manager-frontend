import { useParams, Link } from "react-router-dom";
import { useCars } from "../context/CarContext";
import AlertBadge from "../components/AlertBadge";
import CarPhoto from "../components/CarPhoto";
import {
  getStatus,
  getLastMaintenance,
  getDateStatus,
  ALERT_TYPES,
  DOCUMENTS,
} from "../utils/alerts";

export default function ClientCarDetail() {
  const { id } = useParams();
  const { cars } = useCars();

  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div>
        <p>Voiture introuvable.</p>
        <Link to="/">← Retour</Link>
      </div>
    );
  }

  const sorted = [...car.maintenances].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
  const total = car.maintenances.reduce((sum, m) => sum + m.cost, 0);

  return (
    <div>
      <Link to="/">← Retour aux voitures</Link>

      <h2 className="page-title" style={{ marginTop: 10 }}>
        {car.brand} {car.model} ({car.year})
      </h2>

      <CarPhoto car={car} className="detail-photo" />

      <div className="card" style={{ marginBottom: 16 }}>
        <p className="muted">
          {car.agencyName} • {car.fuel || "Essence"} • {car.gearbox || "Manuelle"} •{" "}
          {car.mileage} km • {car.plate}
        </p>
        {car.pricePerDay > 0 && (
          <p className="price">
            {car.pricePerDay} DT <small>/ jour</small>
          </p>
        )}
        <Link to={`/rent/${car.id}`} className="btn">
          Réserver cette voiture
        </Link>
      </div>

      <div className="charts">
        <div className="card">
          <h3>État de l'entretien</h3>
          {ALERT_TYPES.map((type) => {
            const last = getLastMaintenance(car, type);
            return (
              <p key={type}>
                <strong>{type} :</strong>{" "}
                {last ? (
                  <AlertBadge status={getStatus(car.mileage, last.nextMileage)} />
                ) : (
                  <span className="muted">Aucun historique</span>
                )}
              </p>
            );
          })}
        </div>

        <div className="card">
          <h3>Documents</h3>
          {DOCUMENTS.map((doc) => {
            const status = getDateStatus(car[doc.key]);
            return (
              <p key={doc.key}>
                <strong>{doc.label} :</strong>{" "}
                {status ? (
                  <>
                    <AlertBadge status={status} />{" "}
                    <small className="muted">({car[doc.key]})</small>
                  </>
                ) : (
                  <span className="muted">Non renseignée</span>
                )}
              </p>
            );
          })}
        </div>
      </div>

      <h3>
        Historique complet ({sorted.length} entretiens • {total} DT)
      </h3>
      {sorted.length === 0 && (
        <p className="muted">Aucun entretien enregistré.</p>
      )}

      {sorted.map((m) => (
        <div key={m.id} className="card" style={{ marginBottom: 10 }}>
          <strong>{m.type}</strong> • {m.date} • {m.mileage} km
          <p>
            Coût : {m.cost} DT
            {m.nextMileage && ` • Prochain à ${m.nextMileage} km`}
          </p>
          {m.notes && <p className="muted">{m.notes}</p>}
        </div>
      ))}
    </div>
  );
}