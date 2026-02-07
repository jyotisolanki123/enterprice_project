import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../Config/axiosInstance";
import toast from "react-hot-toast";

// Async thunk to add a new user
export const fetchUserCounts = createAsyncThunk(
  "userDashboard/fetchUserCounts",
  async ({ user_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/user/all/count`, { user_id });
      return response.data;
    } catch (error) {
      console.error("API Error:", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const userDashboardSlice = createSlice({
  name: "userDashboard",
  initialState: {
    list: [],
    projectlist: [],
    userDetails: null,
    loading2: false,
    loading: false,
    userDetailsLoading: false,
    error: null,
  },
  reducers: {
    clearuserDetails: (state) => {
      state.userDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add post

      // Fetch posts
      .addCase(fetchUserCounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserCounts.fulfilled, (state, action) => {
        state.loading = false;
        state.userDetails = action.payload; // Store clients separately
      })
      .addCase(fetchUserCounts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearuserDetails } = userDashboardSlice.actions;
export default userDashboardSlice.reducer;
