import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/client";

export const fetchDoctors = createAsyncThunk(
  "doctors/fetchDoctors",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/user/doctors");
      return response.data.doctors;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch doctors";
      return rejectWithValue(message);
    }
  }
);

const doctorsSlice = createSlice({
  name: "doctors",
  initialState: {
    all: [], // Original unfiltered data
    filtered: [], // Currently displayed data after filtering
    loading: false,
    error: null,
    filters: {
      specialty: "",
      search: "",
    },
  },
  reducers: {
    setFilters: (state, action) => {
      // Update filters
      state.filters = { ...state.filters, ...action.payload };

      // Apply filtering logic
      const { specialty, search } = state.filters;

      state.filtered = state.all.filter((doctor) => {
        // Specialty filter
        const matchesSpecialty =
          !specialty ||
          doctor.doctorInfo?.specialty?.name
            ?.toLowerCase()
            .includes(specialty.toLowerCase());

        // Search filter (search in name and specialty)
        const matchesSearch =
          !search ||
          doctor.name?.toLowerCase().includes(search.toLowerCase()) ||
          doctor.doctorInfo?.specialty?.name
            ?.toLowerCase()
            .includes(search.toLowerCase());

        return matchesSpecialty && matchesSearch;
      });
    },

    clearFilters: (state) => {
      state.filters = { specialty: "", search: "" };
      state.filtered = [...state.all]; // Reset to show all doctors
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;
        state.all = action.payload;
        state.filtered = action.payload; // Initially show all doctors
        state.error = null;
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.all = [];
        state.filtered = [];
      });
  },
});

export const { setFilters, clearFilters, clearError } = doctorsSlice.actions;
export default doctorsSlice.reducer;
