import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api } from "../api";
import { useAuth } from "./AuthContext";

const RentalContext = createContext();

export function RentalProvider({ children }) {
  const { user } = useAuth();
  const [rentals, setRentals] = useState([]);

  const load = useCallback(async () => {
    if (!user) {
      setRentals([]);
      return;
    }
    try {
      setRentals(await api(user.role === "agency" ? "/rentals/agency" : "/rentals/mine"));
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const addRental = async (data) => {
    const r = await api("/rentals", "POST", data);
    setRentals((prev) => [...prev, r]);
    return r;
  };

  const setStatus = async (id, status) => {
    try {
      const r = await api(`/rentals/${id}/status`, "PATCH", { status });
      setRentals((prev) => prev.map((x) => (x.id === id ? r : x)));
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <RentalContext.Provider value={{ rentals, addRental, setStatus, reload: load }}>
      {children}
    </RentalContext.Provider>
  );
}

export const useRental = () => useContext(RentalContext);