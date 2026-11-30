import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api } from "../api";
import { useAuth } from "./AuthContext";

const CarContext = createContext();

export function CarProvider({ children }) {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);

  const load = useCallback(async () => {
    if (!user) {
      setCars([]);
      return;
    }
    try {
      // Agence : ses voitures. Client : toutes les voitures louables.
      setCars(await api(user.role === "agency" ? "/my/cars" : "/cars"));
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const replace = (car) =>
    setCars((prev) => prev.map((c) => (c.id === car.id ? car : c)));

  const addCar = async (data) => {
    const car = await api("/cars", "POST", data);
    setCars((prev) => [...prev, car]);
  };

  const updateCar = async (id, data) =>
    replace(await api(`/cars/${id}`, "PUT", data));

  const deleteCar = async (id) => {
    await api(`/cars/${id}`, "DELETE");
    setCars((prev) => prev.filter((c) => c.id !== id));
  };

  const addMaintenance = async (carId, m) =>
    replace(await api(`/cars/${carId}/maintenances`, "POST", m));

  const deleteMaintenance = async (carId, mid) =>
    replace(await api(`/cars/${carId}/maintenances/${mid}`, "DELETE"));

  return (
    <CarContext.Provider
      value={{ cars, addCar, updateCar, deleteCar, addMaintenance, deleteMaintenance }}
    >
      {children}
    </CarContext.Provider>
  );
}

export const useCars = () => useContext(CarContext);