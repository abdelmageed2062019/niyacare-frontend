import { configureStore } from "@reduxjs/toolkit";
import doctorsReducer from "./slices/doctorSlices";
import specialtiesReducer from "./slices/specialtiesSlice";

export const store = configureStore({
  reducer: {
    doctors: doctorsReducer,
    specialties: specialtiesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});
