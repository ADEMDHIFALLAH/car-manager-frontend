export const ALERT_TYPES = [
  "Vidange",
  "Chaîne de distribution",
  "Courroie de distribution",
];

// Documents à date d'expiration (la clé = nom du champ dans la voiture)
export const DOCUMENTS = [
  { key: "insurance", label: "Assurance" },
  { key: "inspection", label: "Visite technique" },
  { key: "tax", label: "Vignette" },
];

// Alerte selon les km restants
export function getStatus(currentMileage, nextMileage) {
  if (!nextMileage) return null;

  const remaining = nextMileage - currentMileage;

  if (remaining <= 0) return { level: "red", text: "En retard", remaining };
  if (remaining <= 500) return { level: "orange", text: "Bientôt", remaining };
  return { level: "green", text: "OK", remaining };
}

// Alerte selon la date d'expiration ("2026-12-31")
export function getDateStatus(dateStr) {
  if (!dateStr) return null;

  const [y, m, d] = dateStr.split("-").map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days = Math.round((target - today) / 86400000);

  if (days < 0) return { level: "red", text: `Expiré depuis ${-days} j`, days };
  if (days === 0) return { level: "red", text: "Expire aujourd'hui", days };
  if (days <= 30) return { level: "orange", text: `Dans ${days} jours`, days };
  return { level: "green", text: `Dans ${days} jours`, days };
}

// Dernier entretien d'un type donné
export function getLastMaintenance(car, type) {
  const list = car.maintenances
    .filter((m) => m.type === type)
    .sort((a, b) => b.mileage - a.mileage);
  return list[0] || null;
}

// Toutes les alertes d'une voiture : kilomètres + dates
export function getCarAlerts(car) {
  const kmAlerts = ALERT_TYPES.map((type) => {
    const last = getLastMaintenance(car, type);
    return {
      type,
      status: last ? getStatus(car.mileage, last.nextMileage) : null,
    };
  });

  const dateAlerts = DOCUMENTS.map((doc) => ({
    type: doc.label,
    status: getDateStatus(car[doc.key]),
  }));

  return [...kmAlerts, ...dateAlerts].filter((a) => a.status !== null);
}

// Niveau le plus grave : "red", "orange", "green" ou null
export function getWorstLevel(alerts) {
  if (alerts.some((a) => a.status.level === "red")) return "red";
  if (alerts.some((a) => a.status.level === "orange")) return "orange";
  if (alerts.length > 0) return "green";
  return null;
}