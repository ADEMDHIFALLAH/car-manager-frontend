import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { resizeImage } from "../utils/image";
import CarPhoto from "./CarPhoto";

export default function CarForm({ initialValues, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    insurance: "",
    inspection: "",
    tax: "",
    pricePerDay: "",
    fuel: "Essence",
    gearbox: "Manuelle",
    photo: "",
    ...initialValues,
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setForm({ ...form, photo: await resizeImage(file) });
    } catch {
      alert("Image illisible, essayez une autre photo.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      year: Number(form.year),
      mileage: Number(form.mileage),
      pricePerDay: Number(form.pricePerDay) || 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="photo-upload">
        <CarPhoto car={form} className="photo-preview" />
        <label className="btn btn-secondary upload-btn">
          <ImagePlus size={16} /> {form.photo ? "Changer la photo" : "Ajouter une photo"}
          <input type="file" accept="image/*" onChange={handlePhoto} hidden />
        </label>
        {form.photo && (
          <button type="button" className="btn-danger" onClick={() => setForm({ ...form, photo: "" })}>
            Retirer
          </button>
        )}
      </div>

      <input name="brand" placeholder="Marque" value={form.brand} onChange={handleChange} required />
      <input name="model" placeholder="Modèle" value={form.model} onChange={handleChange} required />
      <input name="year" type="number" placeholder="Année" value={form.year} onChange={handleChange} required />
      <input name="plate" placeholder="Immatriculation" value={form.plate} onChange={handleChange} required />
      <input name="mileage" type="number" placeholder="Kilométrage" value={form.mileage} onChange={handleChange} required />

      <h4 className="form-section">Location</h4>

      <label className="field">
        Prix par jour (DT), laisser vide si non louable
        <input name="pricePerDay" type="number" min="0" value={form.pricePerDay} onChange={handleChange} />
      </label>
      <label className="field">
        Carburant
        <select name="fuel" value={form.fuel} onChange={handleChange}>
          <option>Essence</option>
          <option>Diesel</option>
          <option>Hybride</option>
          <option>Électrique</option>
        </select>
      </label>
      <label className="field">
        Boîte de vitesses
        <select name="gearbox" value={form.gearbox} onChange={handleChange}>
          <option>Manuelle</option>
          <option>Automatique</option>
        </select>
      </label>

      <h4 className="form-section">Échéances (facultatif)</h4>

      <label className="field">
        Fin de l'assurance
        <input name="insurance" type="date" value={form.insurance} onChange={handleChange} />
      </label>
      <label className="field">
        Prochaine visite technique
        <input name="inspection" type="date" value={form.inspection} onChange={handleChange} />
      </label>
      <label className="field">
        Fin de la vignette
        <input name="tax" type="date" value={form.tax} onChange={handleChange} />
      </label>

      <button type="submit">{submitLabel}</button>
    </form>
  );
}