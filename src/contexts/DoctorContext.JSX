// src/contexts/DoctorContext.jsx
import { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "../api/client";

const DoctorContext = createContext();

export const DoctorProvider = ({ children }) => {
  const {
    data: specialties,
    isLoading: specialtiesLoading,
    error: specialtiesError,
  } = useQuery({
    queryKey: ["specialties"],
    queryFn: async () => {
      const res = await api.get("/specialties");
      return res.data.specialties;
    },
  });

  const useDoctors = (filters = {}) =>
    useQuery({
      queryKey: ["doctors", filters],
      queryFn: async () => {
        const params = new URLSearchParams(filters).toString();
        const res = await api.get(`/user/doctors?${params}`);
        return res.data.doctors;
      },
      keepPreviousData: true,
    });

  return (
    <DoctorContext.Provider
      value={{ specialties, specialtiesLoading, specialtiesError, useDoctors }}
    >
      {children}
    </DoctorContext.Provider>
  );
};

export const useDoctorContext = () => useContext(DoctorContext);
