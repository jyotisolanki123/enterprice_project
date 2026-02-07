// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axiosInstance from "../Config/axiosInstance";
// import toast from "react-hot-toast";


// // Async thunk to add a new user
// export const addProject = createAsyncThunk(
//   "project/addProject",
//   async ({ projectData, router }, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/project/create`, projectData);
//       if (response?.data?.success === true) {
//         toast.success(response?.data?.message);
//         router.push("/project/list"); // Navigate on success
//       }
//       return response.data;


//     } catch (error) {
//       console.error("Add Project API Error:", error);
//       toast.error(response?.payload?.message);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// // Async thunk to fetch users list
// export const fetchProjects = createAsyncThunk(
//   "project/fetchList",
//   async (filters = {}, { rejectWithValue }) => {
//     try {

//       const response = await axiosInstance.post(`/project/list`, filters);

//       return response.data;
//     } catch (error) {
//       console.error("API Error:", error);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );


// // Async thunk to fetch user details by ID
// export const fetchProjectDetails = createAsyncThunk("project/fetchDetails", async (id, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/project/details`, { id });
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });

// // Async thunk to fetch user details by ID



// // Async thunk to add a new task
// export const addProjectTask = createAsyncThunk(
//   "task/addProjectTask",
//   async ({ projectData, router, itemId2, dispatch }, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/task/create`, projectData);
//       if (response?.data?.success === true) {
//         toast.success(response?.data?.message);
//         dispatch(fetchProjectTasks({ project_id: itemId2 }))
//         router.push(`/project/details?id=${itemId2}`); // Navigate on success
//         localStorage.removeItem("itemId", itemId2)
//       }
//       return response.data;


//     } catch (error) {
//       console.error("Add Project API Error:", error);
//       toast.error(response?.payload?.message);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// // Async thunk to fetch users list
// export const fetchProjectTasks = createAsyncThunk(
//   "task/fetchList",
//   async (filters = {}, { rejectWithValue }) => {
//     try {

//       const response = await axiosInstance.post(`/task/list`, filters);

//       return response.data;
//     } catch (error) {
//       console.error("API Error:", error);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// // Async thunk to fetch user details by ID
// export const updateStatus = createAsyncThunk("project/updateStatus", async ({ id, project_status, dispatch, setDataLoading, router}, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/project/status`, { id, project_status });
//     if (response?.data?.success === true) {
//       toast.success(response?.data?.message);
//       setDataLoading(false)
//       dispatch(fetchProjectDetails(id))
//       router.push("/project/list"); // Navigate on success
//     }
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });

// export const updateProjectStatus = createAsyncThunk("project/updateProjectStatus", async ({ id, status, dispatch, setDataLoading, project_id }, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/project_status`, { id, status });
//     if (response?.data?.success === true) {
//       toast.success(response?.data?.message);
//       setDataLoading(false)
//       dispatch(fetchProjectDetails(id))
//       dispatch(fetchProjectTasks({ project_id }))


//       dispatch(fetchProjects()); // Refresh the list

//     }
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });

// export const updateProjectPriority = createAsyncThunk("project/updateProjectPriority", async ({ id, priority, dispatch, setDataLoading }, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/project/priority`, { id, priority });
//     if (response?.data?.success === true) {
//       setDataLoading(false)
//       toast.success(response?.data?.message);

//       dispatch(fetchProjects());
//     }
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });
// // Async thunk to fetch user details by ID
// export const fetchProjectTaskDetails = createAsyncThunk("task/fetchTaskDetails", async (id, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/task/details`, { id });
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });

// // Async thunk to fetch user details by ID
// export const updateProjectTaskStatus = createAsyncThunk("task/updateProjectTaskStatus", async ({ id, task_status, dispatch, task_id, project_id }, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/task_status`, { id, task_status, task_id, project_id });
//     if (response?.data?.success === true) {
//       // toast.success(response?.data?.message);
//       // router.push("/project/list"); // Navigate on success
//       dispatch(fetchProjectTasks({ project_id: project_id, }))
//       dispatch(fetchProjectTaskDetails(id))
//     }
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });


// // Async thunk to fetch user details by ID
// export const updateTaskStatus = createAsyncThunk("task/updateTaskStatus", async ({ id, status, dispatch, project_id, setDataLoading }, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/task/status`, { id, status, project_id });
//     if (response?.data?.success === true) {
//       setDataLoading(false)
//       dispatch(fetchProjectTasks({ project_id: project_id, }))
      
//       dispatch(fetchProjectDetails(project_id))
//       // toast.success(response?.data?.message);
//       // router.push("/project/list"); // Navigate on success

//     }
//     return response.data;
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });

// export const updateTaskPriority = createAsyncThunk("task/updateTaskPriority", async ({ id, priority, dispatch, project_id, setDataLoading }, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/task/priority`, { id, priority, project_id });
//     if (response?.data?.success === true) {
//       setDataLoading(false)
//       dispatch(fetchProjectTasks({ project_id: project_id, id: task_id }))

//       dispatch(fetchProjectDetails(project_id))

//     }
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });

// export const fetchTaskComment = createAsyncThunk(
//   "task/fetchTaskComment",
//   async (filters = {}, { rejectWithValue }) => {
//     try {

//       const response = await axiosInstance.post(`/comment/list`, filters);

//       return response.data;
//     } catch (error) {
//       console.error("API Error:", error);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// export const taskDelete = createAsyncThunk(
//   "task/taskDeletes",
//   async ({ id, dispatch, project_id, setDataLoading }, { rejectWithValue }) => {
//     try {

//       const response = await axiosInstance.post(`/task/rolledback`, { id: id });
//       if (response?.data?.success) {
//         toast.success("Task deleted successfully");
//         // setDataLoading(false)
//         dispatch(fetchProjectTasks({project_id:project_id}))


//         return response.data;
//       } else {
//         toast.error(response?.data?.message || "Failed to delete");
//         return rejectWithValue(response?.data);
//       }


//     } catch (error) {
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// export const updateProjectGithubFrontend = createAsyncThunk("task/updateProjectGithubFronted", async ({ id, github_frontend_date, dispatch, setDataLoading }, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/project/github_frontend_date`, { id, github_frontend_date });
//     if (response?.data?.success === true) {
//       setDataLoading(false)
//       dispatch(fetchProjects())



//     }
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });

// export const updateProjectGithubBackend = createAsyncThunk("project/updateProjectGithubBackend", async ({ id, github_backend_date, dispatch, setDataLoading }, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/project/github_backend_date`, { id, github_backend_date });
//     if (response?.data?.success === true) {
//       // setDataLoading(false)
//       dispatch(fetchProjects())

//     }
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });
// export const addTaskComment = createAsyncThunk(
//   "task/addTaskComment",
//   async ({ formData, project_id, task_id, dispatch, setFormData, setSelectedFile, setAudioURL, setMentionList }, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/comment/create`, formData);
//       if (response?.data?.success === true) {
//         // toast.success(response?.data?.message);
//         dispatch(fetchTaskComment({ project_id, task_id }))
//         setFormData({
//           project_id: project_id,
//           task_id: task_id,
//           documents: [],
//           audio_recording: "",
//           assigned_ids: [],
//           comments: "",
//         });
//         setSelectedFile(null)
//         setAudioURL(null)
//         setMentionList([])
//       }
//       return response.data;


//     } catch (error) {
//       console.error("Add Project API Error:", error);
//       toast.error(response?.payload?.message);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );



// export const deleteTaskComment = createAsyncThunk("task/deleteTaskComment", async ({ id, project_id, task_id, dispatch ,setDataLoading}, { rejectWithValue }) => {
//   try {
//     const response = await axiosInstance.post(`/comment/destroy`, { id });
//     if (response?.data?.success === true) {
//       // toast.success(response?.data?.message);
//       setDataLoading(false)
//       dispatch(fetchTaskComment({ project_id, task_id }))
//     }
//     return response.data;
//   } catch (error) {
//     return rejectWithValue(error.response?.data || error.message);
//   }
// });

// // Async thunk to fetch users list
// export const fetchcommentUsers = createAsyncThunk(
//   "project/fetchCUsersList",
//   async (filters = {}, { rejectWithValue }) => {
//     try {

//       const response = await axiosInstance.post(`/comment/users`, filters);

//       return response.data;
//     } catch (error) {
//       console.error("API Error:", error);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );
// const projectSlice = createSlice({
//   name: "project",
//   initialState: {
//     taskCommentList: [],
//     list: [],
//     userlist: [],
//     projectDetails: null,
//     detailLoading: false,
//     taskList: [],
//     projectTaskDetails: null,
//     taskListLoading: false,
//     taskDetailsLoading: false,
//     taskDeleteLoading: false,
//     projectGitLoading: false,
//     userLoading: false,
//     loading: false,
//     loading2: false,
//     commentdLoading: false,
//     addcommentLoading:false,
//     commentLoading: false,

//     error: null,
//   },
//   reducers: {
//     clearProjectDetails: (state) => {
//       state.projectDetails = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder

//       // Add Project
//       .addCase(addProject.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.successMessage = null;
//       })
//       .addCase(addProject.fulfilled, (state, action) => {
//         state.loading = false;
//         // state.list.push(action.payload);
//       })
//       .addCase(addProject.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Fetch Project List
//       .addCase(fetchProjects.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchProjects.fulfilled, (state, action) => {
//         state.loading = false;
//         state.list = action.payload;
//       })
//       .addCase(fetchProjects.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Fetch project Details
//       .addCase(fetchProjectDetails.pending, (state) => {
//         state.detailLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchProjectDetails.fulfilled, (state, action) => {
//         state.detailLoading = false;
//         state.projectDetails = action.payload;
//       })
//       .addCase(fetchProjectDetails.rejected, (state, action) => {
//         state.detailLoading = false;
//         state.error = action.payload;
//       })


//       // Handle Update Project Status
//       .addCase(updateProjectStatus.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updateProjectStatus.fulfilled, (state, action) => {
//         state.loading = false;
//         if (!state.list || !Array.isArray(state.list)) {
//           state.list = []; // Ensure state.list is an array before mapping
//         }

//         const updatedProject = action.payload;

//         state.list = state.list.map(project =>
//           project.id === updatedProject.id
//             ? { ...project, status: updatedProject.status }
//             : project
//         );
//       })
//       .addCase(updateProjectStatus.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Handle Update project Status
//       .addCase(updateStatus.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updateStatus.fulfilled, (state, action) => {
//         state.loading = false;
//         const updatedUser = action.payload;

//         // Ensure state.list is an array before mapping
//         if (!Array.isArray(state.list)) {
//           state.list = [];
//         }

//         state.list = state.list.map(user =>
//           user.id === updatedUser.id ? { ...user, project_status: updatedUser.project_status } : user
//         );
//       })
//       .addCase(updateStatus.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Handle Update project priority
//       .addCase(updateProjectPriority.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updateProjectPriority.fulfilled, (state, action) => {
//         state.loading = false;
//         // Update the user status in the list
//         const updatedProject = action.payload;

//         // ✅ Ensure state.list is an array before using map()
//         if (Array.isArray(state.list)) {
//           state.list = state.list.map(user =>
//             user.id === updatedProject.id ? { ...user, priority: updatedProject?.priority } : user
//           );
//         } else {
//           state.list = [updatedProject]; // ✅ Ensure it's always an array
//         }
//       })
//       .addCase(updateProjectPriority.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Add Task
//       .addCase(addProjectTask.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//         state.successMessage = null;
//       })
//       .addCase(addProjectTask.fulfilled, (state, action) => {
//         state.loading = false;
//         // state.taskList.push(action.payload);
//       })
//       .addCase(addProjectTask.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Fetch Task List
//       .addCase(fetchProjectTasks.pending, (state) => {
//         state.taskListLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchProjectTasks.fulfilled, (state, action) => {
//         state.taskListLoading = false;
//         state.taskList = action.payload;
//       })
//       .addCase(fetchProjectTasks.rejected, (state, action) => {
//         state.taskListLoading = false;
//         state.error = action.payload;
//       })
//       //task delete
//       // Handle Update task github frontend
//       .addCase(taskDelete.pending, (state) => {
//         state.taskDeleteLoading = true;
//         state.error = null;
//       })
//       .addCase(taskDelete.fulfilled, (state, action) => {
//         state.taskDeleteLoading = false;
//         const updatedUser = action.payload;

//         // // Ensure state.list is an array before mapping
//         // if (!Array.isArray(state.list)) {
//         //   state.list = []; // Initialize as empty array if it's not already an array
//         // }

//         // // Update the list
//         // state.list = state.list.map(user =>
//         //   user.id === updatedUser.id
//         //     ? { ...user, github_backend_date: updatedUser?.github_backend_date }
//         //     : user
//         // );
//       })
//       .addCase(taskDelete.rejected, (state, action) => {
//         state.taskDeleteLoading = false;
//         state.error = action.payload;
//       })


//       // task details
//       .addCase(fetchProjectTaskDetails.pending, (state) => {
//         state.taskDetailsLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchProjectTaskDetails.fulfilled, (state, action) => {
//         state.taskDetailsLoading = false;
//         state.projectTaskDetails = action.payload;
//       })
//       .addCase(fetchProjectTaskDetails.rejected, (state, action) => {
//         state.taskDetailsLoading = false;
//         state.error = action.payload;
//       })

//       // Handle Update User Status
//       .addCase(updateProjectTaskStatus.pending, (state) => {
//         state.taskListLoading = true;
//         state.error = null;
//       })
//       .addCase(updateProjectTaskStatus.fulfilled, (state, action) => {
//         state.taskListLoading = false;
//         // Update the user status in the list
//         const updatedUser = action.payload;
//         state.taskList = state.taskList.map(user =>
//           user.id === updatedUser.id ? { ...user, status: updatedUser.status } : user
//         );
//       })
//       .addCase(updateProjectTaskStatus.rejected, (state, action) => {
//         state.taskListLoading = false;
//         state.error = action.payload;
//       })

//       // Handle Update task Status
//       .addCase(updateTaskStatus.pending, (state) => {
//         state.loading2 = true;
//         state.error = null;
//       })
//       .addCase(updateTaskStatus.fulfilled, (state, action) => {
//         state.loading2 = false;
//         // Update the user status in the list




//       })
//       .addCase(updateTaskStatus.rejected, (state, action) => {
//         state.loading2 = false;
//         state.error = action.payload;
//       })

//       // Handle Update task Status
//       .addCase(updateTaskPriority.pending, (state) => {
//         state.loading2 = true;
//         state.error = null;
//       })
//       .addCase(updateTaskPriority.fulfilled, (state, action) => {
//         state.loading2 = false;

//       })
//       .addCase(updateTaskPriority.rejected, (state, action) => {
//         state.loading2 = false;
//         state.error = action.payload;
//       })


//       // Handle Update post github frontend
//       .addCase(updateProjectGithubFrontend.pending, (state) => {
//         state.projectGitLoading = true;
//         state.error = null;
//       })
//       .addCase(updateProjectGithubFrontend.fulfilled, (state, action) => {
//         state.projectGitLoading = false;
//         const updatedUser = action.payload;

//         // // Ensure state.list is an array before mapping
//         // if (!Array.isArray(state.list)) {
//         //   state.list = []; // Initialize as empty array if it's not already an array
//         // }

//         // // Update the list
//         // state.list = state.list.map(user =>
//         //   user.id === updatedUser.id
//         //     ? { ...user, github_frontend_date: updatedUser?.github_frontend_date }
//         //     : user
//         // );
//       })
//       .addCase(updateProjectGithubFrontend.rejected, (state, action) => {
//         state.projectGitLoading = false;
//         state.error = action.payload;
//       })

//       // Handle Update task github frontend
//       .addCase(updateProjectGithubBackend.pending, (state) => {
//         state.projectGitLoading = true;
//         state.error = null;
//       })
//       .addCase(updateProjectGithubBackend.fulfilled, (state, action) => {
//         state.projectGitLoading = false;
//         const updatedUser = action.payload;

//         // // Ensure state.list is an array before mapping
//         // if (!Array.isArray(state.list)) {
//         //   state.list = []; // Initialize as empty array if it's not already an array
//         // }

//         // // Update the list
//         // state.list = state.list.map(user =>
//         //   user.id === updatedUser.id
//         //     ? { ...user, github_backend_date: updatedUser?.github_backend_date }
//         //     : user
//         // );
//       })
//       .addCase(updateProjectGithubBackend.rejected, (state, action) => {
//         state.projectGitLoading = false;
//         state.error = action.payload;
//       })

//       // Add task Comment
//       .addCase(addTaskComment.pending, (state) => {
//         state.addcommentLoading = true;
//         state.error = null;
//         state.successMessage = null;
//       })
//       .addCase(addTaskComment.fulfilled, (state, action) => {
//         state.addcommentLoading = false;
        
//         // state.taskCommentList.push(action.payload)
//       })
//       .addCase(addTaskComment.rejected, (state, action) => {
//         state.addcommentLoading = false;
//         state.error = action.payload;
//       })

//       // Fetch Task Comment List
//       .addCase(fetchTaskComment.pending, (state) => {
//         state.commentLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchTaskComment.fulfilled, (state, action) => {
//         state.commentLoading = false;
//         state.taskCommentList = action.payload;
//       })
//       .addCase(fetchTaskComment.rejected, (state, action) => {
//         state.commentLoading = false;
//         state.error = action.payload;
//       })

//       // Handle Delete Task Comment
//       .addCase(deleteTaskComment.pending, (state) => {
//         state.commentdLoading = true;
//         state.error = null;
//       })
//       .addCase(deleteTaskComment.fulfilled, (state, action) => {
//         state.commentdLoading = false;
//         // if (!Array.isArray(state.taskCommentList)) {
//         //   state.taskCommentList = []; // Initialize as an empty array if it's not already an array
//         // }
//         // const updatedUser = action.payload;
//         // state.taskCommentList = state.taskCommentList.map(user => user.id === updatedUser.id ? { ...user, id: updatedUser.id } : user);
//       })
//       .addCase(deleteTaskComment.rejected, (state, action) => {
//         state.commentdLoading = false;
//         state.error = action.payload;
//       })

//       //fetch commented user list
//       // Fetch Project List
//       .addCase(fetchcommentUsers.pending, (state) => {
//         state.userLoading = true;
//         state.error = null;
//       })
//       .addCase(fetchcommentUsers.fulfilled, (state, action) => {
//         state.userLoading = false;
//         state.userlist = action.payload;
//       })
//       .addCase(fetchcommentUsers.rejected, (state, action) => {
//         state.userLoading = false;
//         state.error = action.payload;
//       })

//   },
// });

// export const { clearProjectDetails } = projectSlice.actions;
// export default projectSlice.reducer;



import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../Config/axiosInstance";
import toast from "react-hot-toast";

// Async thunk to fetch projects list
export const fetchProjects = createAsyncThunk(
  "project/fetchList",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/list`, filters);
      return response.data;
    } catch (error) {
      console.error("Fetch Projects API Error:", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to add or update a project
export const addProject = createAsyncThunk(
  "project/addProject",
  async ({ projectData, dispatch }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/create`, projectData);
      console.log("addProject response:", response.data);
      if (response?.data?.success === true) {
        toast.success(response?.data?.message);
        await dispatch(fetchProjects({ limit: 10, page: 1, project_status: null })).unwrap();
        if (projectData.id || response?.data?.data?.id) {
          await dispatch(fetchProjectDetails(projectData.id || response?.data?.data?.id)).unwrap();
        }
      } else {
        toast.error(response?.data?.message || "Failed to save project");
      }
      return response.data;
    } catch (error) {
      console.error("Add Project API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to save project");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to fetch project details by ID
export const fetchProjectDetails = createAsyncThunk(
  "project/fetchDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/details`, { id });
      return response.data;
    } catch (error) {
      console.error("Fetch Project Details API Error:", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to add a new task
// export const addProjectTask = createAsyncThunk(
//   "task/addProjectTask",
//   async ({ projectData, dispatch, itemId }, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/task/create`, projectData);
//       console.log("addProjectTask response:", response.data);
//       if (response?.data?.success === true) {
//         toast.success(response?.data?.message);
//         if (itemId) {
//           await dispatch(fetchProjectTasks({ project_id: itemId })).unwrap();
//         }
//       } else {
//         toast.error(response?.data?.message || "Failed to add task");
//       }
//       return response.data;
//     } catch (error) {
//       console.error("Add Project Task API Error:", error);
//       toast.error(error?.response?.data?.message || "Failed to add task");
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// export const addProjectTask = createAsyncThunk(
//   "task/addProjectTask",
//   async ({ projectData, dispatch, itemId }, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/task/create`, {
//         ...projectData,
//         project_id: Number(itemId), // Ensure project_id is included
//       });
//       console.log("addProjectTask response:", response.data);
//       if (response?.data?.success === true) {
//         toast.success(response?.data?.message || "Task added successfully");
//         if (itemId) {
//           await dispatch(fetchProjectTasks({ project_id: Number(itemId), limit: 10, page: 1 })).unwrap();
//         }
//       } else {
//         toast.error(response?.data?.message || "Failed to add task");
//       }
//       return response.data;
//     } catch (error) {
//       console.error("Add Project Task API Error:", error);
//       toast.error(error?.response?.data?.message || "Failed to add task");
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );


export const addProjectTask = createAsyncThunk(
  "task/addProjectTask",
  async ({ projectData, dispatch, itemId }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/task/create`, {
        ...projectData,
        project_id: Number(itemId),
      });
      console.log("addProjectTask response:", response.data);
      if (response?.data?.success === true) {
        toast.success(response?.data?.message || "Task added successfully");
        if (itemId) {
          console.log("Dispatching fetchProjectTasks with project_id:", Number(itemId));
          await dispatch(fetchProjectTasks({ project_id: Number(itemId), limit: 10, page: 1 })).unwrap();
          console.log("fetchProjectTasks dispatched successfully");
        }
      } else {
        toast.error(response?.data?.message || "Failed to add task");
      }
      return response.data;
    } catch (error) {
      console.error("Add Project Task API Error:", error, error?.response?.data);
      toast.error(error?.response?.data?.message || "Failed to add task");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);
// Async thunk to fetch tasks list
// export const fetchProjectTasks = createAsyncThunk(
//   "task/fetchList",
//   async (filters = {}, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/task/list`, filters);
//       return response.data;
//     } catch (error) {
//       console.error("Fetch Tasks API Error:", error);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );
// export const fetchProjectTasks = createAsyncThunk(
//   "task/fetchList",
//   async (filters = {}, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/task/list`, {
//         ...filters,
//         project_id: Number(filters.project_id), // Ensure project_id is a number
//       });
//       console.log("fetchProjectTasks response:", response.data);
//       return response.data;
//     } catch (error) {
//       console.error("Fetch Tasks API Error:", error);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

export const fetchProjectTasks = createAsyncThunk(
  "task/fetchList",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/task/list`, {
        ...filters,
        project_id: Number(filters.project_id), // Ensure project_id is a number
      });
      console.log("fetchProjectTasks response:", response.data); // Debug log
      return response.data; // Adjust based on actual API response structure
    } catch (error) {
      console.error("Fetch Tasks API Error:", error, error?.response?.data);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);
// Async thunk to update project status (active/inactive)
export const updateStatus = createAsyncThunk(
  "project/updateStatus",
  async ({ id, project_status, dispatch }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/status`, { id, project_status });
      console.log("updateStatus response:", response.data);
      if (response?.data?.success === true) {
        toast.success(response?.data?.message);
        await dispatch(fetchProjectDetails(id)).unwrap();
        await dispatch(fetchProjects({ limit: 10, page: 1, project_status: null })).unwrap();
      }
      return response.data;
    } catch (error) {
      console.error("Update Status API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to update project status");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to update project status (e.g., To Do, In Progress)
export const updateProjectStatus = createAsyncThunk(
  "project/updateProjectStatus",
  async ({ id, status, dispatch, project_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project_status`, { id, status });
      console.log("updateProjectStatus response:", response.data);
      if (response?.data?.success === true) {
        toast.success(response?.data?.message);
        await dispatch(fetchProjectDetails(id)).unwrap();
        await dispatch(fetchProjects({ limit: 10, page: 1, project_status: null })).unwrap();
        if (project_id) {
          await dispatch(fetchProjectTasks({ project_id })).unwrap();
        }
      }
      return response.data;
    } catch (error) {
      console.error("Update Project Status API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to update project status");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to update project priority
export const updateProjectPriority = createAsyncThunk(
  "project/updateProjectPriority",
  async ({ id, priority, dispatch }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/priority`, { id, priority });
      console.log("updateProjectPriority response:", response.data);
      if (response?.data?.success === true) {
        toast.success(response?.data?.message);
        await dispatch(fetchProjects({ limit: 10, page: 1, project_status: null })).unwrap();
      }
      return response.data;
    } catch (error) {
      console.error("Update Project Priority API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to update project priority");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to fetch task details by ID
// export const fetchProjectTaskDetails = createAsyncThunk(
//   "task/fetchTaskDetails",
//   async (id, { rejectWithValue }) => {
//     try {
//       const response = await axiosInstance.post(`/task/details`, { id });
//       return response.data;
//     } catch (error) {
//       console.error("Fetch Task Details API Error:", error);
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );


export const fetchProjectTaskDetails = createAsyncThunk(
  "task/fetchTaskDetails",
  async (id, { rejectWithValue }) => {
    try {
      console.log("Fetching task details for ID:", id);
      const response = await axiosInstance.post(`/task/details`, { id });
      console.log("fetchProjectTaskDetails response:", response.data);
      return response.data;
    } catch (error) {
      console.error("Fetch Task Details API Error:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch task details"
      );
    }
  }
);

// Async thunk to update project task status
export const updateProjectTaskStatus = createAsyncThunk(
  "task/updateProjectTaskStatus",
  async ({ id, task_status, dispatch, task_id, project_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/task_status`, { id, task_status, task_id, project_id });
      console.log("updateProjectTaskStatus response:", response.data);
      if (response?.data?.success === true) {
        await dispatch(fetchProjectTasks({ project_id })).unwrap();
        await dispatch(fetchProjectTaskDetails(id)).unwrap();
      }
      return response.data;
    } catch (error) {
      console.error("Update Project Task Status API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to update task status");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to update task status
export const updateTaskStatus = createAsyncThunk(
  "task/updateTaskStatus",
  async ({ id, status, dispatch, project_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/task/status`, { id, status, project_id });
      console.log("updateTaskStatus response:", response.data);
      if (response?.data?.success === true) {
        await dispatch(fetchProjectTasks({ project_id })).unwrap();
        await dispatch(fetchProjectDetails(project_id)).unwrap();
      }
      return response.data;
    } catch (error) {
      console.error("Update Task Status API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to update task status");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to update task priority
export const updateTaskPriority = createAsyncThunk(
  "task/updateTaskPriority",
  async ({ id, priority, dispatch, project_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/task/priority`, { id, priority, project_id });
      console.log("updateTaskPriority response:", response.data);
      if (response?.data?.success === true) {
        await dispatch(fetchProjectTasks({ project_id })).unwrap();
        await dispatch(fetchProjectDetails(project_id)).unwrap();
      }
      return response.data;
    } catch (error) {
      console.error("Update Task Priority API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to update task priority");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to fetch task comments
export const fetchTaskComment = createAsyncThunk(
  "task/fetchTaskComment",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/comment/list`, filters);
      return response.data;
    } catch (error) {
      console.error("Fetch Task Comment API Error:", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to delete a task
export const taskDelete = createAsyncThunk(
  "task/taskDeletes",
  async ({ id, dispatch, project_id }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/task/rolledback`, { id });
      console.log("taskDelete response:", response.data);
      if (response?.data?.success) {
        toast.success("Task deleted successfully");
        await dispatch(fetchProjectTasks({ project_id })).unwrap();
        return response.data;
      } else {
        toast.error(response?.data?.message || "Failed to delete task");
        return rejectWithValue(response?.data);
      }
    } catch (error) {
      console.error("Delete Task API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to delete task");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to update project github frontend date
export const updateProjectGithubFrontend = createAsyncThunk(
  "task/updateProjectGithubFronted",
  async ({ id, github_frontend_date, dispatch }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/github_frontend_date`, { id, github_frontend_date });
      console.log("updateProjectGithubFrontend response:", response.data);
      if (response?.data?.success === true) {
        await dispatch(fetchProjects({ limit: 10, page: 1, project_status: null })).unwrap();
      }
      return response.data;
    } catch (error) {
      console.error("Update Project Github Frontend API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to update github frontend date");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to update project github backend date
export const updateProjectGithubBackend = createAsyncThunk(
  "project/updateProjectGithubBackend",
  async ({ id, github_backend_date, dispatch }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/project/github_backend_date`, { id, github_backend_date });
      console.log("updateProjectGithubBackend response:", response.data);
      if (response?.data?.success === true) {
        await dispatch(fetchProjects({ limit: 10, page: 1, project_status: null })).unwrap();
      }
      return response.data;
    } catch (error) {
      console.error("Update Project Github Backend API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to update github backend date");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to add a task comment
export const addTaskComment = createAsyncThunk(
  "task/addTaskComment",
  async (
    {
      formData,
      project_id,
      task_id,
      campaign_id,
      post_id,
      collaboration_id,
      dispatch,
      setFormData,
      setSelectedFile,
      setAudioURL,
      setMentionList,
    },
    { rejectWithValue }
  ) => {
    try {
      let payload = {
        project_id: project_id || "",
        task_id: task_id || "",
        campaign_id: campaign_id || "",
        post_id: post_id || "",
        collaboration_id: collaboration_id || "",
        comments: formData?.comments || "",
        assigned_ids: formData?.assigned_ids || [],
      };

      if (formData?.documents?.length > 0) {
        payload.documents = formData.documents;
      }

      if (formData?.audio_recording) {
        payload.audio_recording = formData.audio_recording;
      }

      const response = await axiosInstance.post(`/comment/create`, payload);
      console.log("addTaskComment response:", response.data);
      if (response?.data?.success) {
        toast.success(response?.data?.message || "Comment added successfully");
        setFormData({
          project_id: "",
          task_id: "",
          campaign_id: "",
          collaboration_id: "",
          post_id: "",
          documents: [],
          audio_recording: "",
          assigned_ids: [],
          comments: "",
        });
        setSelectedFile(null);
        setAudioURL(null);
        setMentionList([]);
        await dispatch(
          fetchTaskComment({
            project_id,
            task_id,
            campaign_id,
            post_id,
            collaboration_id,
          })
        ).unwrap();
        return response.data;
      } else {
        toast.error(response?.data?.message || "Failed to add comment");
        return rejectWithValue(response?.data);
      }
    } catch (error) {
      console.error("Add Comment API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to add comment");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to delete a task comment
export const deleteTaskComment = createAsyncThunk(
  "task/deleteTaskComment",
  async (
    {
      id,
      project_id,
      task_id,
      post_id,
      campaign_id,
      collaboration_id,
      dispatch,
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await axiosInstance.post(`/comment/destroy`, { id });
      console.log("deleteTaskComment response:", response.data);
      if (response?.data?.success) {
        toast.success(response?.data?.message || "Comment deleted successfully");
        await dispatch(
          fetchTaskComment({
            project_id,
            task_id,
            post_id,
            campaign_id,
            collaboration_id,
          })
        ).unwrap();
        return response.data;
      } else {
        toast.error(response?.data?.message || "Failed to delete comment");
        return rejectWithValue(response?.data);
      }
    } catch (error) {
      console.error("Delete Comment API Error:", error);
      toast.error(error?.response?.data?.message || "Failed to delete comment");
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk to fetch comment users list
export const fetchcommentUsers = createAsyncThunk(
  "project/fetchCUsersList",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/comment/users`, filters);
      return response.data;
    } catch (error) {
      console.error("Fetch Comment Users API Error:", error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const projectSlice = createSlice({
  name: "project",
  initialState: {
    taskCommentList: [],
    list: [],
    userlist: [],
    projectDetails: null,
    detailLoading: false,
    taskList: [],
    
   projectTaskDetails: {
      data: null,
      loading: false,
      error: null,
    },
    taskListLoading: false,
    taskDetailsLoading: false,
    taskDeleteLoading: false,
    projectGitLoading: false,
    userLoading: false,
    loading: false,
    loading2: false,
    commentLoading: false,
    addcommentLoading: false,
    deleteCommentLoading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearProjectDetails: (state) => {
      state.projectDetails = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add Project
      .addCase(addProject.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(addProject.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.success && action.payload?.data) {
          console.log("addProject.fulfilled payload:", action.payload);
          state.projectDetails = action.payload.data;
          if (!Array.isArray(state.list)) {
            state.list = [];
          }
          const projectIndex = state.list.findIndex((project) => project.id === action.payload.data.id);
          if (projectIndex >= 0) {
            state.list[projectIndex] = action.payload.data;
          } else {
            state.list.push(action.payload.data);
          }
          state.successMessage = action.payload.message;
        }
      })
      .addCase(addProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Project List
      // .addCase(fetchProjects.pending, (state) => {
      //   state.loading = true;
      //   state.error = null;
      // })
      // .addCase(fetchProjects.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.list = action.payload.data || action.payload;
      // })
      // .addCase(fetchProjects.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.payload;
      // })

        // Fetch Project List
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Project Details
      .addCase(fetchProjectDetails.pending, (state) => {
        state.detailLoading = true;
        state.error = null;
      })
      .addCase(fetchProjectDetails.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.projectDetails = action.payload.data || action.payload;
      })
      .addCase(fetchProjectDetails.rejected, (state, action) => {
        state.detailLoading = false;
        state.error = action.payload;
      })
      // Update Project Status (To Do, In Progress, etc.)
      .addCase(updateProjectStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProjectStatus.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.success && action.payload?.data) {
          if (!Array.isArray(state.list)) {
            state.list = [];
          }
          state.list = state.list.map((project) =>
            project.id === action.payload.data.id
              ? { ...project, status: action.payload.data.status }
              : project
          );
          state.projectDetails = {
            ...state.projectDetails,
            status: action.payload.data.status,
          };
        }
      })
      .addCase(updateProjectStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Project Status (Active/Inactive)
      .addCase(updateStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateStatus.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.success && action.payload?.data) {
          if (!Array.isArray(state.list)) {
            state.list = [];
          }
          state.list = state.list.map((project) =>
            project.id === action.payload.data.id
              ? { ...project, project_status: action.payload.data.project_status }
              : project
          );
          state.projectDetails = {
            ...state.projectDetails,
            project_status: action.payload.data.project_status,
          };
        }
      })
      .addCase(updateStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Project Priority
      .addCase(updateProjectPriority.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProjectPriority.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.success && action.payload?.data) {
          if (!Array.isArray(state.list)) {
            state.list = [];
          }
          state.list = state.list.map((project) =>
            project.id === action.payload.data.id
              ? { ...project, priority: action.payload.data.priority }
              : project
          );
          state.projectDetails = {
            ...state.projectDetails,
            priority: action.payload.data.priority,
          };
        }
      })
      .addCase(updateProjectPriority.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Task
      .addCase(addProjectTask.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(addProjectTask.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.success && action.payload?.data) {
          if (!Array.isArray(state.taskList)) {
            state.taskList = [];
          }
          state.taskList.push(action.payload.data);
          state.successMessage = action.payload.message;
        }
      })
      .addCase(addProjectTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Task List
      .addCase(fetchProjectTasks.pending, (state) => {
        state.taskListLoading = true;
        state.error = null;
      })
      // .addCase(fetchProjectTasks.fulfilled, (state, action) => {
      //   state.taskListLoading = false;
      //   state.taskList = action.payload.data || action.payload;
      // })

      .addCase(fetchProjectTasks.fulfilled, (state, action) => {
        state.taskListLoading = false;
        console.log("fetchProjectTasks.fulfilled payload:", action.payload);
        state.taskList = Array.isArray(action.payload.data?.data)
          ? action.payload.data.data
          : Array.isArray(action.payload.data)
          ? action.payload.data
          : Array.isArray(action.payload)
          ? action.payload
          : [];
        state.total = action.payload.data?.total || action.payload.total || 0;
        console.log("Updated taskList:", state.taskList, "Total:", state.total);
      })
      .addCase(fetchProjectTasks.rejected, (state, action) => {
        state.taskListLoading = false;
        state.error = action.payload;
      })
      // Delete Task
      .addCase(taskDelete.pending, (state) => {
        state.taskDeleteLoading = true;
        state.error = null;
      })
      .addCase(taskDelete.fulfilled, (state, action) => {
        state.taskDeleteLoading = false;
        if (action.payload?.success) {
          state.taskList = state.taskList.filter((task) => task.id !== action.payload.data.id);
        }
      })
      .addCase(taskDelete.rejected, (state, action) => {
        state.taskDeleteLoading = false;
        state.error = action.payload;
      })
      // Fetch Task Details
    .addCase(fetchProjectTaskDetails.pending, (state) => {
        state.projectTaskDetails.loading = true;
        state.projectTaskDetails.error = null;
      })
      .addCase(fetchProjectTaskDetails.fulfilled, (state, action) => {
        state.projectTaskDetails.loading = false;
        state.projectTaskDetails.data = action.payload;
      })
      .addCase(fetchProjectTaskDetails.rejected, (state, action) => {
        state.projectTaskDetails.loading = false;
        state.projectTaskDetails.error = action.payload;
      })
      // Update Project Task Status
      .addCase(updateProjectTaskStatus.pending, (state) => {
        state.taskListLoading = true;
        state.error = null;
      })
      .addCase(updateProjectTaskStatus.fulfilled, (state, action) => {
        state.taskListLoading = false;
        if (action.payload?.success && action.payload?.data) {
          state.taskList = state.taskList.map((task) =>
            task.id === action.payload.data.id
              ? { ...task, status: action.payload.data.status }
              : task
          );
          state.projectTaskDetails = {
            ...state.projectTaskDetails,
            status: action.payload.data.status,
          };
        }
      })
      .addCase(updateProjectTaskStatus.rejected, (state, action) => {
        state.taskListLoading = false;
        state.error = action.payload;
      })
      // Update Task Status
      .addCase(updateTaskStatus.pending, (state) => {
        state.loading2 = true;
        state.error = null;
      })
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        state.loading2 = false;
        if (action.payload?.success && action.payload?.data) {
          state.taskList = state.taskList.map((task) =>
            task.id === action.payload.data.id
              ? { ...task, status: action.payload.data.status }
              : task
          );
        }
      })
      .addCase(updateTaskStatus.rejected, (state, action) => {
        state.loading2 = false;
        state.error = action.payload;
      })
      // Update Task Priority
      .addCase(updateTaskPriority.pending, (state) => {
        state.loading2 = true;
        state.error = null;
      })
      .addCase(updateTaskPriority.fulfilled, (state, action) => {
        state.loading2 = false;
        if (action.payload?.success && action.payload?.data) {
          state.taskList = state.taskList.map((task) =>
            task.id === action.payload.data.id
              ? { ...task, priority: action.payload.data.priority }
              : task
          );
        }
      })
      .addCase(updateTaskPriority.rejected, (state, action) => {
        state.loading2 = false;
        state.error = action.payload;
      })
      // Update Project Github Frontend
      .addCase(updateProjectGithubFrontend.pending, (state) => {
        state.projectGitLoading = true;
        state.error = null;
      })
      .addCase(updateProjectGithubFrontend.fulfilled, (state, action) => {
        state.projectGitLoading = false;
        if (action.payload?.success && action.payload?.data) {
          state.list = state.list.map((project) =>
            project.id === action.payload.data.id
              ? { ...project, github_frontend_date: action.payload.data.github_frontend_date }
              : project
          );
          if (state.projectDetails?.id === action.payload.data.id) {
            state.projectDetails.github_frontend_date = action.payload.data.github_frontend_date;
          }
        }
      })
      .addCase(updateProjectGithubFrontend.rejected, (state, action) => {
        state.projectGitLoading = false;
        state.error = action.payload;
      })
      // Update Project Github Backend
      .addCase(updateProjectGithubBackend.pending, (state) => {
        state.projectGitLoading = true;
        state.error = null;
      })
      .addCase(updateProjectGithubBackend.fulfilled, (state, action) => {
        state.projectGitLoading = false;
        if (action.payload?.success && action.payload?.data) {
          state.list = state.list.map((project) =>
            project.id === action.payload.data.id
              ? { ...project, github_backend_date: action.payload.data.github_backend_date }
              : project
          );
          if (state.projectDetails?.id === action.payload.data.id) {
            state.projectDetails.github_backend_date = action.payload.data.github_backend_date;
          }
        }
      })
      .addCase(updateProjectGithubBackend.rejected, (state, action) => {
        state.projectGitLoading = false;
        state.error = action.payload;
      })
      // Add Task Comment
      .addCase(addTaskComment.pending, (state) => {
        state.addcommentLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(addTaskComment.fulfilled, (state, action) => {
        state.addcommentLoading = false;
        if (action.payload?.success && action.payload?.data) {
          if (!Array.isArray(state.taskCommentList)) {
            state.taskCommentList = [];
          }
          state.taskCommentList.push(action.payload.data);
        }
      })
      .addCase(addTaskComment.rejected, (state, action) => {
        state.addcommentLoading = false;
        state.error = action.payload;
      })
      // Fetch Task Comment List
      .addCase(fetchTaskComment.pending, (state) => {
        state.commentLoading = true;
        state.error = null;
      })
      .addCase(fetchTaskComment.fulfilled, (state, action) => {
        state.commentLoading = false;
        state.taskCommentList = action.payload.data || action.payload;
      })
      .addCase(fetchTaskComment.rejected, (state, action) => {
        state.commentLoading = false;
        state.error = action.payload;
      })
      // Delete Task Comment
      .addCase(deleteTaskComment.pending, (state) => {
        state.deleteCommentLoading = true;
        state.error = null;
      })
      .addCase(deleteTaskComment.fulfilled, (state, action) => {
        state.deleteCommentLoading = false;
        if (action.payload?.success) {
          state.taskCommentList = state.taskCommentList.filter(
            (comment) => comment.id !== action.payload.data.id
          );
        }
      })
      .addCase(deleteTaskComment.rejected, (state, action) => {
        state.deleteCommentLoading = false;
        state.error = action.payload;
      })
      // Fetch Comment Users List
      .addCase(fetchcommentUsers.pending, (state) => {
        state.userLoading = true;
        state.error = null;
      })
      .addCase(fetchcommentUsers.fulfilled, (state, action) => {
        state.userLoading = false;
        state.userlist = action.payload.data || action.payload;
      })
      .addCase(fetchcommentUsers.rejected, (state, action) => {
        state.userLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearProjectDetails } = projectSlice.actions;
export default projectSlice.reducer;