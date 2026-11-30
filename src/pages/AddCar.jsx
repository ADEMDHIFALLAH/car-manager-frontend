import { useNavigate } from "react-router-dom";
import { useCars } from "../context/CarContext";
import CarForm from "../components/CarForm";

export default function AddCar() {
  const { addCar } = useCars();
  const navigate = useNavigate();

  const empty = {
    brand: "", model: "", year: "", plate: "", mileage: "",
    insurance: "", inspection: "", tax: "",
  };

  return (
    <div>
      <h2 className="page-title">Ajouter une voiture</h2>
      <CarForm
        initialValues={empty}
        submitLabel="Enregistrer"
        onSubmit={async (data) => {
          try {
            await addCar(data);
            navigate("/");
          } catch (e) {
            alert(e.message);
          }
        }}
      />
    </div>
  );
}