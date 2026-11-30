import { useState } from "react";

const TYPES = [
  "Vidange",
  "Chaîne de distribution",
  "Courroie de distribution",
  "Filtre à air",
  "Filtre habitacle",
  "Pneus",
  "Freins",
  "Batterie",
  "Autre",
];

// Intervalle conseillé en km pour chaque type (modifiable par l'utilisateur)
const DEFAULT_INTERVAL = {
  Vidange: 10000,
  "Chaîne de distribution": 150000,
  "Courroie de distribution": 100000,
  "Filtre à air": 20000,
  "Filtre habitacle": 15000,
  Pneus: 40000,
  Freins: 30000,
  Batterie: 60000,
};

export default function MaintenanceForm({ car, onAdd }) {
  const [form, setForm] = useState({
    type: "Vidange",
    date: new Date().toISOString().slice(0, 10),
    mileage: car.mileage,
    interval: DEFAULT_INTERVAL["Vidange"],
    cost: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "type") {
      setForm({
        ...form,
        type: value,
        interval: DEFAULT_INTERVAL[value] || "",
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mileage = Number(form.mileage);
    const interval = Number(form.interval);

    onAdd({
      type: form.type,
      date: form.date,
      mileage,
      cost: Number(form.cost) || 0,
      notes: form.notes,
      nextMileage: interval ? mileage + interval : null,
    });

    setForm({ ...form, cost: "", notes: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h3>Ajouter un entretien</h3>

      <select name="type" value={form.type} onChange={handleChange}>
        {TYPES.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>

      <input name="date" type="date" value={form.date} onChange={handleChange} required />

      <input
        name="mileage"
        type="number"
        placeholder="Kilométrage actuel"
        value={form.mileage}
        onChange={handleChange}
        required
      />

      <input
        name="interval"
        type="number"
        placeholder="Prochain entretien dans (km)"
        value={form.interval}
        onChange={handleChange}
      />

      <input
        name="cost"
        type="number"
        placeholder="Coût (DT)"
        value={form.cost}
        onChange={handleChange}
      />

      <input
        name="notes"
        placeholder="Notes (huile 5W30, garage...)"
        value={form.notes}
        onChange={handleChange}
      />

      <button type="submit">Ajouter l'entretien</button>
    </form>
  );
}