import { Car, Building2, User } from "lucide-react";
import { useRental } from "../context/RentalContext";

export default function Welcome() {
  const { setRole } = useRental();

  return (
    <div className="welcome">
      <Car size={48} color="#3b82f6" />
      <h1>Car Manager</h1>
      <p className="muted">Choisissez votre espace</p>

      <div className="role-grid">
        <button className="role-card" onClick={() => setRole("company")}>
          <Building2 size={36} />
          <h3>Agence / Propriétaire</h3>
          <p>Gérer les voitures, les entretiens, les prix et les demandes</p>
        </button>

        <button className="role-card" onClick={() => setRole("client")}>
          <User size={36} />
          <h3>Client</h3>
          <p>Consulter l'entretien, choisir les dates et réserver</p>
        </button>
      </div>
    </div>
  );
}