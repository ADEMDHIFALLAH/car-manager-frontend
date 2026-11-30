import { Car } from "lucide-react";

export default function CarPhoto({ car, className = "car-photo" }) {
  if (car.photo) {
    return <img src={car.photo} alt={`${car.brand} ${car.model}`} className={className} />;
  }
  return (
    <div className={`${className} car-photo-empty`}>
      <Car size={48} />
    </div>
  );
}