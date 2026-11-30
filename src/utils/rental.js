export const STATUS = {
  pending: { label: "En attente", level: "orange" },
  confirmed: { label: "Confirmée", level: "green" },
  active: { label: "En cours", level: "blue" },
  returned: { label: "Terminée", level: "gray" },
  rejected: { label: "Refusée", level: "red" },
  cancelled: { label: "Annulée", level: "red" },
};

// Statuts qui bloquent la voiture sur ces dates
const BLOCKING = ["pending", "confirmed", "active"];

// Date d'aujourd'hui au format "2026-11-26" (heure locale)
export function todayStr() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// Nombre de jours entre deux dates "YYYY-MM-DD"
export function daysBetween(start, end) {
  const [y1, m1, d1] = start.split("-").map(Number);
  const [y2, m2, d2] = end.split("-").map(Number);
  const a = new Date(y1, m1 - 1, d1);
  const b = new Date(y2, m2 - 1, d2);
  return Math.round((b - a) / 86400000);
}

// La voiture est libre si aucune location bloquante ne chevauche [start, end]
export function isCarFree(rentals, carId, start, end) {
  return rentals.every(
    (r) =>
      r.carId !== carId ||
      !BLOCKING.includes(r.status) ||
      end <= r.start ||
      start >= r.end
  );
}