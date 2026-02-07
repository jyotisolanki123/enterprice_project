import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../Config/axiosInstance";
import toast from "react-hot-toast";

export const fetchCounts = createAsyncThunk(
  "adminDashBoard/fetchCounts",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/admin/dashboard`, filters);
      console.log("fetchCounts response:", response.data);
      return response.data;
    } catch (error) {
      console.error("fetchCounts API Error:", error);
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

// export const fetchProjectsList = createAsyncThunk(
//   "adminDashBoard/fetchProjectsList",
//   async ({ user_id }, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/project/list/name`, {
//         user_id,
//       });
//       console.log("fetchProjectsList response:", response.data);
//       return response.data;
//     } catch (error) {
//       console.error("fetchProjectsList API Error:", error);
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );


export const fetchProjectsList = createAsyncThunk(
  "adminDashBoard/fetchProjectsList",
  async ({ user_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/list/name`, {
        user_id,
        project_status: 0, // Assuming 0 is for active projects
      });
      console.log("fetchProjectsList response:", response.data);
      return response.data;
    } catch (error) {
      console.error("fetchProjectsList API Error:", error);
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

export const fetchCountsDetails = createAsyncThunk(
  "adminDashboard/fetchDetails",
  async ({ project_id, user_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/task/count`, {
        project_id,
        user_id,
      });
      console.log("fetchCountsDetails response:", response.data);
      return response.data;
    } catch (error) {
      console.error("fetchCountsDetails API Error:", error);
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

export const updateCampaignStatus = createAsyncThunk(
  "campaigns/updateCampaignStatus",
  async (
    { id, project_id, status, dispatch, setDataLoading },
    { rejectWithValue }
  ) => {
    try {
      const response = await axiosInstance.post(`/campaigns_status`, {
        id,
        status,
      });
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        setDataLoading(false);
        dispatch(fetchCounts({ project_id }));
      }
      return response.data;
    } catch (error) {
      console.error("updateCampaignStatus API Error:", error);
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

const adminDashboardSlice = createSlice({
  name: "adminDashBoard",
  initialState: {
    list: { data: {} }, // Match expected structure
    projectlist: { data: [] }, // Match expected structure
    adminDetails: { data: {} }, // Match expected structure
    loading: false,
    loading2: false,
    adminDetailsLoading: false,
    error: null,
  },
  reducers: {
    clearadminDetails: (state) => {
      state.adminDetails = { data: {} };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCounts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchCounts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProjectsList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjectsList.fulfilled, (state, action) => {
        state.loading = false;
        state.projectlist = action.payload;
      })
      .addCase(fetchProjectsList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchCountsDetails.pending, (state) => {
        state.adminDetailsLoading = true;
        state.error = null;
      })
      .addCase(fetchCountsDetails.fulfilled, (state, action) => {
        state.adminDetailsLoading = false;
        state.adminDetails = action.payload;
      })
      .addCase(fetchCountsDetails.rejected, (state, action) => {
        state.adminDetailsLoading = false;
        state.error = action.payload;
      })
      .addCase(updateCampaignStatus.pending, (state) => {
        state.loading2 = true;
        state.error = null;
      })
      .addCase(updateCampaignStatus.fulfilled, (state) => {
        state.loading2 = false;
      })
      .addCase(updateCampaignStatus.rejected, (state, action) => {
        state.loading2 = false;
        state.error = action.payload;
      });
  },
});

export const { clearadminDetails } = adminDashboardSlice.actions;
export default adminDashboardSlice.reducer;
