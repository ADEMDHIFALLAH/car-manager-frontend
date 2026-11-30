import { useParams, Link } from "react-router-dom";
import { useCars } from "../context/CarContext";
import MaintenanceForm from "../components/MaintenanceForm";
import AlertBadge from "../components/AlertBadge";
import {
  getStatus,
  getLastMaintenance,
  getDateStatus,
  ALERT_TYPES,
  DOCUMENTS,
} from "../utils/alerts";

export default function CarDetail() {
  const { id } = useParams();
  const { cars, addMaintenance, deleteMaintenance } = useCars();

  const car = cars.find((c) => c.id === Number(id));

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
      <Link to="/">← Retour</Link>

      <h2 className="page-title" style={{ marginTop: 10 }}>
        {car.brand} {car.model} ({car.year})
      </h2>
      <p className="muted">
        {car.plate} • {car.mileage} km •{" "}
        <Link to={`/edit/${car.id}`}>Modifier</Link>
      </p>

      <div className="charts">
        <div className="card">
          <h3>Entretien (kilomètres)</h3>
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
          <h3>Documents (dates)</h3>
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

      <MaintenanceForm car={car} onAdd={(m) => addMaintenance(car.id, m)} />

      <h3 style={{ marginTop: 24 }}>Historique ({total} DT au total)</h3>
      {sorted.length === 0 && <p className="muted">Aucun entretien enregistré.</p>}

      {sorted.map((m) => (
        <div key={m.id} className="card" style={{ marginBottom: 10 }}>
          <strong>{m.type}</strong> • {m.date} • {m.mileage} km
          <p>
            Coût : {m.cost} DT
            {m.nextMileage && ` • Prochain à ${m.nextMileage} km`}
          </p>
          {m.notes && <p>{m.notes}</p>}
          <button className="btn-danger" onClick={() => deleteMaintenance(car.id, m.id)}>
            Supprimer
          </button>
        </div>
      ))}
    </div>
  );
}