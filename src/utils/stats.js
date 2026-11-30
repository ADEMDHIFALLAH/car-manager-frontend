// Toutes les interventions de toutes les voitures dans une seule liste
export function getAllMaintenances(cars) {
  return cars.flatMap((c) =>
    c.maintenances.map((m) => ({ ...m, carName: `${c.brand} ${c.model}` }))
  );
}

// Coût total par mois : [{ month: "2026-11", total: 120 }]
export function costByMonth(list) {
  const map = {};
  list.forEach((m) => {
    const key = m.date.slice(0, 7);
    map[key] = (map[key] || 0) + m.cost;
  });
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, total]) => ({ month, total }));
}

// Coût total par type : [{ name: "Vidange", value: 80 }]
export function costByType(list) {
  const map = {};
  list.forEach((m) => {
    map[m.type] = (map[m.type] || 0) + m.cost;
  });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
}