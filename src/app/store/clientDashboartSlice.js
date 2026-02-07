import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../Config/axiosInstance";

export const fetchClientCounts = createAsyncThunk(
  "clientDashboard/fetchClientCounts",
  async ({ client_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/client/all/count`, { client_id });
      console.log("response from client count", response.data)
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const clientDashboardSlice = createSlice({
  name: "clientDashboard",
  initialState: {
    clientDetails: {},
    loading: false,
    error: null,
  },
  reducers: {
    clearClientDetails: (state) => {
      state.clientDetails ={};
    },
  },
  
  extraReducers: (builder) => {
    builder
      .addCase(fetchClientCounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClientCounts.fulfilled, (state, action) => {
        state.loading = false;
        state.clientDetails = action.payload;
      })
     .addCase(fetchClientCounts.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
  console.error("fetchClientCounts error:", action.payload);
});
  },
});

export const { clearClientDetails } = clientDashboardSlice.actions;
export default clientDashboardSlice.reducer;