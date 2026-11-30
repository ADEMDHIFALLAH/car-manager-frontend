import { useParams, useNavigate, Link } from "react-router-dom";
import { useCars } from "../context/CarContext";
import CarForm from "../components/CarForm";

export default function EditCar() {
  const { id } = useParams();
  const { cars, updateCar } = useCars();
  const navigate = useNavigate();

  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <div>
        <p>Voiture introuvable.</p>
        <Link to="/">← Retour</Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">Modifier {car.brand} {car.model}</h2>
      <CarForm
        initialValues={car}
        submitLabel="Mettre à jour"
        onSubmit={async (data) => {
          try {
            await updateCar(car.id, data);
            navigate("/");
          } catch (e) {
            alert(e.message);
          }
        }}
      />
    </div>
  );
}