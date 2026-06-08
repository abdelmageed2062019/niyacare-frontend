import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/client";

// Fetch all specialties
export const fetchSpecialties = createAsyncThunk(
  "specialties/fetchSpecialties",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/specialties");
      console.log(response.data.specialties);

      return response.data.specialties;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch specialties";
      return rejectWithValue(message);
    }
  }
);

// Add a new specialty
export const addSpecialty = createAsyncThunk(
  "specialties/addSpecialty",
  async (name, { rejectWithValue }) => {
    try {
      const response = await api.post("/specialties", { name });
      return response.data.specialty;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to add specialty";
      return rejectWithValue(message);
    }
  }
);

// Update an existing specialty
export const updateSpecialty = createAsyncThunk(
  "specialties/updateSpecialty",
  async ({ id, name }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/specialties/${id}`, { name });
      return response.data.specialty;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to update specialty";
      return rejectWithValue(message);
    }
  }
);

const specialtiesSlice = createSlice({
  name: "specialties",
  initialState: {
    data: [],
    loading: false,
    error: null,
    operationLoading: false, // For add/update operations
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch specialties
      .addCase(fetchSpecialties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSpecialties.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(fetchSpecialties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add specialty
      .addCase(addSpecialty.pending, (state) => {
        state.operationLoading = true;
        state.error = null;
      })
      .addCase(addSpecialty.fulfilled, (state, action) => {
        state.operationLoading = false;
        state.data.push(action.payload);
        state.error = null;
      })
      .addCase(addSpecialty.rejected, (state, action) => {
        state.operationLoading = false;
        state.error = action.payload;
      })
      // Update specialty
      .addCase(updateSpecialty.pending, (state) => {
        state.operationLoading = true;
        state.error = null;
      })
      .addCase(updateSpecialty.fulfilled, (state, action) => {
        state.operationLoading = false;
        const index = state.data.findIndex(
          (specialty) => specialty.id === action.payload.id
        );
        if (index !== -1) {
          state.data[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateSpecialty.rejected, (state, action) => {
        state.operationLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = specialtiesSlice.actions;
export default specialtiesSlice.reducer;
