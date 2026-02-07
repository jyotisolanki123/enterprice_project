// "use client"
// import { addProject, fetchProjectDetails } from '@/app/store/projectSlice';
// import { fetchUsers } from '@/app/store/userSlice';
// import { OtherIcons } from '@/assests/icons';
// import FileUpload from '@/components/common/Attachments/FileUpload';
// import CustomDatePicker from '@/components/common/DatePicker/CustomDatePicker';
// import { Dropdown001 } from '@/components/common/Dropdown/Dropdown01';
// import { Dropdown002 } from '@/components/common/Dropdown/Dropdown02';
// import { Dropdown003, Dropdown03 } from '@/components/common/Dropdown/Dropdown03';
// import useMasterData from '@/components/common/Helper/usemasterData';
// import { ScreenFreezeLoader } from '@/components/common/Loader/Loader';
// import LayOut from '@/components/LayOut';
// import { CircleX } from 'lucide-react';
// import { useRouter } from 'next/navigation';
// import { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';

// const AddProject = () => {
//     const router = useRouter()
//     const dispatch = useDispatch();
    
//     const projectPriority=useMasterData("47")
//     const projectStage=useMasterData("48")
//     const usersList = useSelector((state) => state.user?.employeeList?.data);
//     const projectDetailData = useSelector((state) => state?.project?.projectDetails?.data);
//     const projectLoading = useSelector((state) => state.project);

//     const [itemId, setItemId] = useState(null);
//     const [isEditMode, setIsEditMode] = useState(false);
//     useEffect(() => {
//         if (typeof window !== "undefined") {
//             const params = new URLSearchParams(window.location.search);
//             setItemId(params.get("id"));
//             setIsEditMode(params.get("edit") === "true"); // Convert string to boolean
//         }
//     }, []);

//     const [formData, setFormData] = useState({
//         project_name: "",
//         client_id: null,
//         start_date: "",
//         due_date: "",
//         priority: "",
//         project_leader: null,
//         project_stage: "",
//         team: [],
//         attachments: [],
//         description: "",

//     });
//     const [errors, setErrors] = useState({
//         project_name: false,
//         client_id: false,

//     })
//     const [searchTrigger, setSearchTrigger] = useState(0);

//     useEffect(() => {
//         const sendData = { is_employee: 1, status:0, };
//         dispatch(fetchUsers(sendData));
//     }, [searchTrigger, dispatch,]);


//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prevState => ({
//             ...prevState,
//             [name]: value
//         }));
//         setErrors((prevData) => ({
//             ...prevData,
//             [name]: false,
//         }));
//     };

//     const handleDropdownChange = (field, value) => {
//         setFormData(prevState => ({
//             ...prevState,
//             [field]: value
//         }));
//         setErrors((prevData) => ({
//             ...prevData,
//             [field]: false,
//         }));
//     };
//     useEffect(() => {
//         if (itemId) {
//             dispatch(fetchProjectDetails(itemId));
//         }
//     }, [dispatch, itemId]);
//     useEffect(() => {
//         if (itemId && projectDetailData) {

//             setFormData({
//                 id: projectDetailData?.id,
//                 project_name: projectDetailData?.project_name,
//                 client_id: projectDetailData?.client_id,
//                 start_date: projectDetailData?.start_date,
//                 due_date: projectDetailData?.due_date,
//                 priority: projectDetailData?.priority,
//                 project_leader: projectDetailData?.project_leader,
//                 project_stage: projectDetailData?.project_stage,
//                 team: (projectDetailData?.team_leaders.map((item) => item?.id)),
//                 attachments: projectDetailData?.attachments ? JSON.parse(projectDetailData?.attachments) : [],
//                 description: projectDetailData?.description
//             })
//         }
//     }, [itemId, projectDetailData])
  
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         let newErrors = {
//             project_name: formData?.project_name ? false : true,
//             client_id: formData?.client_id ? false : true,
//         }
//         setErrors(newErrors);
//         const hasAnyError = Object.values(newErrors).some(
//             (value) => value === true
//         );
//         if (hasAnyError) {
//             // await Swal.fire({
//             //     text: "Please fill all the required fields.",
//             //     confirmButtonText: "OK",
//             // });
//             return;
//         } else {
//             try {
//                 const updatedFormData = {
//                     ...formData,
//                     // team: JSON.stringify(formData?.team), // Convert array of IDs to JSON string
//                 };
//                 dispatch(addProject({ projectData: updatedFormData, router }));
//             } catch (error) {
//                 console.error("Error updating project:", error);
//             }
//         }
//     };
//     const handleClose = () => {
//         router.push("/project/list")
//         localStorage.removeItem("itemId", itemId)
//     }
//     return (
//         <LayOut>
//             {projectLoading?.detailLoading && (<ScreenFreezeLoader/>)}
//             <div className="flex-col justify-center items-center mx-auto sm:flex sm:mx-0">
//                 <div className="flex justify-content-between w-full">
//                     <div className="text-[32px] text-2xl w-full ml:20 sm:ml-[7px] tracking-tight">{itemId ? "Update Project" : "Add New Project"}</div>
//                     <div className="flex justify-end absolute right-3 top-[90px]">
//                         <button
//                             onClick={handleClose}
//                             className="text-gray-700 hover:text-black">
//                             <CircleX size={30} strokeWidth={1.5} />
//                         </button>
//                     </div>
//                 </div>
//                 <div className="h-screen justify-center items-center mx-auto sm:mt-3 mt-5 sm:flex xl:-mt-[50px]">
//                     <form className="bg-white  h-[100%]  rounded-lg w-full mb-4 sm:p-8 sm:w-[650px] space-y-6" onSubmit={handleSubmit}>
//                         <div className="flex-col justify-between sm:flex sm:flex-row">
//                             <label className="text-[20px] block">Project Name<span className='text-red-600'>*</span></label>
//                             <div className="flex flex-col">
//                                 <input
//                                     className="border border-[#0000004D] h-10 p-2 rounded-lg text-m w-[310px] md:w-[400px] placeholder:text-gray-400 sm:ml-7 sm:w-[350px]"
//                                     type='text'
//                                     placeholder='Enter Project Name'
//                                     value={formData?.project_name}
//                                     onChange={handleChange}
//                                     name='project_name'
//                                     autoComplete='off'
//                                 />
//                                 {errors?.project_name && (
//                                     <p className="flex text-red-500 text-sm items-center mt-2 sm:ml-7">
//                                         {OtherIcons.error_svg} <span className="ml-1">Please Enter Project Name</span>
//                                     </p>
//                                 )}
//                             </div>
//                         </div>


//                         <div className="flex-col justify-between sm:flex sm:flex-row">
//                             <label className="text-[20px] block">Client Name <span className='text-red-600'>*</span></label>
//                             <div className="flex flex-col">
//                                 <Dropdown003
//                                     selectedValue={formData?.client_id}
//                                     onSelect={(value) => handleDropdownChange("client_id", value)}
//                                     label="Select Client"
//                                     type="client"
//                                 />
//                                 {errors?.client_id && (
//                                     <p className="flex text-red-500 text-sm items-center mt-2">
//                                         {OtherIcons.error_svg} <span className="ml-1">Please Select Client Name</span>
//                                     </p>
//                                 )}
//                             </div>
//                         </div>
//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Starting date</label>
//                             {/* <input className="border border-[#0000004D] h-10 p-2 rounded-lg text-m w-[310px] md:w-[400px] ml-7 placeholder:text-gray-700 sm:w-[350px]" type='Date' placeholder='Enter Starting date' /> */}
//                             <CustomDatePicker
//                                 selectedDate={formData?.start_date}
//                                 onChange={(date) => handleDropdownChange("start_date", date)} />
//                         </div>

//                         <div className='justify-between sm:flex'>
//                             <label className="text-[20px] block">Due date</label>
//                             {/* <input className="border border-[#0000004D] h-10 p-2 rounded-lg text-m w-[310px] md:w-[400px] ml-14 placeholder:text-gray-700 sm:w-[350px]" type='Date' placeholder='Enter Due date' /> */}
//                             <CustomDatePicker
//                                 selectedDate={formData?.due_date}
//                                 onChange={(date) => handleDropdownChange("due_date", date)} />

//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block mr-16">Priority</label>
//                             <Dropdown001
//                                 options={projectPriority}
//                                 selectedValue={formData?.priority}
//                                 onSelect={(value) => handleDropdownChange("priority", value)}

//                                 label="Select Priority"
//                             />
//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block mr-4">Project Leader</label>
//                             <Dropdown03
//                                 options={usersList}
//                                 selectedValue={formData?.project_leader}
//                                 onSelect={(value) => handleDropdownChange("project_leader", value)}
//                                 label="Select Project Leader"
//                                 type="project"
//                             />
//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block mr-6">Project Stage</label>
//                             <Dropdown001
//                                 options={projectStage}
//                                 selectedValue={formData?.project_stage}
//                                 onSelect={(value) => handleDropdownChange("project_stage", value)}
//                                 label="Select Stage"
//                             />
//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block mr-20">Team</label>
//                             <Dropdown002
                                
//                                 selectedValue={formData?.team}
//                                 onSelect={(value) => handleDropdownChange("team", value)}
//                                 label="Select Team"
//                                 project_id=""
//                             />
//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] text-black block font-medium">Attachments</label>
//                             <FileUpload
//                                 onFilesChange={(files) => {

//                                     setFormData((prev) => ({
//                                         ...prev,
//                                         attachments: files,

//                                     }))
//                                 }

//                                 }
//                                 initialFiles={formData.attachments} />



//                         </div>
//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Description</label>
//                             <textarea className="border border-[#0000004D] h-40 p-2 rounded-lg text-m w-[310px] md:w-[400px] placeholder:text-gray-600 sm:ml-[35px] sm:w-[350px]" type='text' placeholder='Enter Description....'  value={formData?.description ?? ""} onChange={handleChange} name='description' autoComplete='off'/>
//                         </div>

//                         <div className='justify-end w-full sm:flex mb-6'>
//                             <button
//                                 type="submit"
//                                 className="flex bg-black border border-[#0000004D] h-10 justify-center p-2 rounded-lg text-gray-100 text-m w-[310px] items-center md:w-[400px] sm:w-[350px] mb-6"
//                                 disabled={projectLoading?.loading}
//                             >
//                                 {projectLoading?.loading ? (
//                                     <div className="border-2 border-gray-100 border-t-transparent h-5 rounded-full w-5 animate-spin"></div>
//                                 ) : (
//                                     itemId ? "Update" : "Submit"
//                                 )}
//                             </button>
//                         </div>
//                     </form>
//                 </div>
               

//             </div>

//         </LayOut>
//     );
// }

// export default AddProject
"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { createSelector } from "reselect";
import {
  addProject,
  updateStatus,
  updateProjectStatus,
  fetchProjectDetails,
  clearProjectDetails,
} from "@/app/store/projectSlice";
import { fetchUsers } from "@/app/store/userSlice";
import { AddProperty } from "@/components/common/Dropdown/Dropdown01";
import { Dropdown002 } from "@/components/common/Dropdown/Dropdown02";
import DropdownStatus01 from "@/components/common/Dropdown/DropdownStatus01";
import {
  projectAddProperty,
  projectPriority,
  statusProject,
} from "@/components/common/Helper/Helper";
import { useOutsideClick } from "@/components/common/OutsideClick/useOutsideClick";
import dayjs from "dayjs";
import styles from "./Project.module.scss";
import useUserData from "@/components/common/Helper/useUserData";
import { UserProfileImageUpload } from "@/components/common/Attachments/UserProfileImageUploader";
import CustomDatePicker from "@/components/common/DatePicker/CustomDatePicker";
import { Dropdown003 } from "@/components/common/Dropdown/Dropdown03";

// Local parseJsonSafely implementation (use this if not exported from Helper)
const parseJsonSafely = (jsonString) => {
  try {
    return JSON.parse(jsonString) || [];
  } catch (error) {
    console.error("JSON parse error:", error);
    return [];
  }
};

// Memoized selector for usersList
const selectUserState = (state) => state.user;
const selectUsersList = createSelector(
  [selectUserState],
  (user) => user?.employeeList?.data || []
);

const AddProject = ({ isOpen, onClose, projectDetailData }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const userData = useUserData();
  const usersList = useSelector(selectUsersList);
  const { projectDetails, detailLoading, error: reduxError } = useSelector(
    (state) => state.project
  );
  const createdProjectIdRef = useRef(null);
  const datePickerRef = useRef(null);
  const { ref } = useOutsideClick(onClose, isOpen, [datePickerRef]);
  const projectCache = useRef(new Map());

  const [itemId, setItemId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [projectData, setProjectData] = useState(null);
  const [isActive, setIsActive] = useState(1);
  const [selectedPropertyType, setSelectedPropertyType] = useState("");

  const initialForm = useMemo(
  () => ({
    project_name: "",
    client_id: "",
    company_id: "", // Add if required
    status: "To Do",
    start_date: "",
    due_date: "",
    priority: "High",
    project_leader: "",
    team: [],
    project_json: "",
    project_status: 1,
    media_upload: [],
  }),
  []
);

  const [form, setForm] = useState(initialForm);
  const [dynamicFields, setDynamicFields] = useState([]);

  // Fetch itemId from URL
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
      setItemId(id ? Number(id) : null);
      console.log("Fetched itemId from URL:", id);
      if (!id && projectDetailData?.id) {
        console.warn("No itemId in URL, using projectDetailData.id");
        setItemId(projectDetailData.id);
      }
    }
  }, [projectDetailData]);

  // Fetch users if not already loaded
  useEffect(() => {
    if (usersList.length === 0) {
      dispatch(fetchUsers({ is_employee: 1, status: 0 }))
        .unwrap()
        .then(() => console.log("Users fetched successfully:", usersList))
        .catch((err) => {
          setError("Failed to load users.");
          console.error("Failed to fetch users:", err);
        });
    }
  }, [dispatch, usersList.length]);

  // Initialize form and fetch project details
  useEffect(() => {
    const fetchAndInitializeForm = async () => {
      if (!isOpen) {
        setForm(initialForm);
        setDynamicFields([]);
        setIsActive(1);
        setError("");
        setProjectData(null);
        createdProjectIdRef.current = null;
        projectCache.current.clear();
        dispatch(clearProjectDetails());
        console.log("Create mode - Reset form");
        return;
      }

      let data = projectDetailData || projectCache.current.get(itemId) || projectDetails;
      if (itemId && !data) {
        try {
          const details = await dispatch(fetchProjectDetails(itemId)).unwrap();
          data = details?.data || details;
          projectCache.current.set(itemId, data);
        } catch (error) {
          setError(
            error?.status === 404
              ? "Project not found."
              : error?.status === 401 || error?.status === 403
              ? "Unauthorized access."
              : "Failed to load project details."
          );
          console.error("Failed to fetch project details:", error);
          return;
        }
      }

      if (data) {
        console.log("Project data:", data);
        setProjectData(data);
        createdProjectIdRef.current = data.id;

        // Normalize team data
        let teamIds = [];
        if (Array.isArray(data?.team_leaders)) {
          teamIds = data.team_leaders
            .map((item) => (typeof item === "object" && item?.id ? String(item.id) : String(item)))
            .filter((id) => id && usersList.some((user) => String(user.id) === id));
        } else if (typeof data?.team_leaders === "string") {
          teamIds = parseJsonSafely(data.team_leaders)
            .map(String)
            .filter((id) => id && usersList.some((user) => String(user.id) === id));
        } else if (Array.isArray(data?.team)) {
          teamIds = data.team
            .map(String)
            .filter((id) => id && usersList.some((user) => String(user.id) === id));
        } else if (typeof data?.team === "string") {
          teamIds = parseJsonSafely(data.team)
            .map(String)
            .filter((id) => id && usersList.some((user) => String(user.id) === id));
        }

        const projectStatus = data?.project_status ?? 1;
        const mediaUpload = Array.isArray(data?.media_upload)
          ? data.media_upload
          : parseJsonSafely(data?.media_upload) || [];

        const projectLeaderId = data?.project_leader ? String(data.project_leader) : "";
        setForm({
          id: data?.id || "",
          project_name: data?.project_name || "Unnamed Project",
          client_id: data?.client_id ? String(data.client_id) : "",
          start_date: data?.start_date || "",
          due_date: data?.due_date || "",
          priority: data?.priority || "High",
          project_leader: projectLeaderId,
          status: data?.status || "To Do",
          project_stage: data?.project_stage || "",
          team: teamIds,
          project_json: data?.project_json || "",
          project_status: projectStatus,
          media_upload: mediaUpload,
        });

        let parsedFields = parseJsonSafely(data?.project_json) || [];
        if (mediaUpload.length > 0 && !parsedFields.some((field) => field.type === "Files & Media")) {
          parsedFields.push({
            id: Date.now().toString(),
            type: "Files & Media",
            label: "Files & Media",
            value: mediaUpload,
          });
        }
        setDynamicFields(parsedFields);
        setIsActive(projectStatus);

        if (projectLeaderId && !usersList.find((user) => String(user.id) === projectLeaderId)) {
          console.warn(`Project leader ID ${projectLeaderId} not found in usersList`);
        }
        if (teamIds.length > 0) {
          const missingTeamMembers = teamIds.filter(
            (id) => !usersList.find((user) => String(user.id) === id)
          );
          if (missingTeamMembers.length > 0) {
            console.warn(`Team member IDs not found in usersList: ${missingTeamMembers.join(", ")}`);
          }
        }
      }
    };

    fetchAndInitializeForm();
  }, [isOpen, itemId, projectDetailData, projectDetails, dispatch, usersList, initialForm]);

  const handleSave = useCallback(async () => {
    if (!form.project_name.trim()) {
      setError("Project name is required");
      console.log("Validation failed: Project name is empty");
      return;
    }
    if (form.start_date && form.due_date && dayjs(form.start_date).isAfter(form.due_date)) {
      setError("Start date cannot be after due date");
      console.log("Validation failed: Invalid date range");
      return;
    }

    setIsSaving(true);
    setError("");

    const validTeamIds = (form.team || [])
      .map(String)
      .filter((id) => id && usersList.some((user) => String(user.id) === id));

    if (form.team.length > 0 && validTeamIds.length === 0) {
      setError("Selected team members are invalid or no longer available.");
      setIsSaving(false);
      console.log("Validation failed: No valid team members");
      return;
    }

    const payload = {
      ...form,
      id: createdProjectIdRef.current || itemId,
      project_json: JSON.stringify(dynamicFields),
      team: JSON.stringify(validTeamIds),
      media_upload: JSON.stringify(form.media_upload || []),
    };
    console.log("Save payload:", payload);

    try {
      const res = await dispatch(addProject({ projectData: payload, dispatch })).unwrap();
      console.log("Saved project:", res?.data);
      createdProjectIdRef.current = res?.data?.id || createdProjectIdRef.current;
      projectCache.current.set(itemId || res?.data?.id, res?.data || res);
      setProjectData(res?.data || res);
      setForm((prev) => ({
        ...prev,
        ...res?.data,
        team: Array.isArray(res?.data?.team_leaders)
          ? res.data.team_leaders
              .map((item) => (typeof item === "object" && item?.id ? String(item.id) : String(item)))
              .filter(Boolean)
          : validTeamIds,
        media_upload: Array.isArray(res?.data?.media_upload)
          ? res.data.media_upload
          : parseJsonSafely(res.data?.media_upload) || [],
      }));
      setIsActive(res?.data?.project_status ?? 1);
      setDynamicFields(parseJsonSafely(res?.data?.project_json) || []);
      setIsSaving(false);
      onClose();
    } catch (error) {
      setError(error?.message || "Failed to save project.");
      console.error("Error saving project:", error);
      setIsSaving(false);
    }
  }, [dispatch, form, dynamicFields, onClose, itemId, usersList]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  }, []);

  const handleDropdownChange = useCallback((field, value) => {
    console.log(`Dropdown changed - ${field}:`, value);
    setForm((prev) => ({
      ...prev,
      [field]: field === "team" ? (Array.isArray(value) ? value : []) : String(value),
    }));
    setError("");
  }, []);

  const handleStatusChange = useCallback(
    async (value) => {
      setForm((prev) => ({ ...prev, status: value }));
      setError("");
      if (itemId) {
        try {
          await dispatch(
            updateProjectStatus({
              id: itemId,
              status: value,
              dispatch,
              project_id: itemId,
            })
          ).unwrap();
        } catch (error) {
          setError(error?.message || "Failed to update project status.");
          console.error("Failed to update project status:", error);
        }
      }
    },
    [dispatch, itemId]
  );

  const handleAddProperty = useCallback(
    (type) => {
      if (type !== "Text" && dynamicFields.some((field) => field.type === type)) return;
      const id = Date.now().toString();
      const label = type === "Text" ? "" : type;
      const value = type === "Tags" || type === "Files & Media" ? [] : "";
      setDynamicFields((prev) => [...prev, { id, type, label, value }]);
      setSelectedPropertyType("");
      setError("");
    },
    [dynamicFields]
  );

  const updateDynamicFieldValue = useCallback((index, newValue) => {
    setDynamicFields((prev) => {
      const updated = [...prev];
      updated[index].value = newValue;
      return updated;
    });
    setError("");
  }, []);

  const updateLabel = useCallback((index, labelValue) => {
    setDynamicFields((prev) => {
      const updated = [...prev];
      updated[index].label = labelValue;
      return updated;
    });
    setError("");
  }, []);

  const handleToggleStatus = useCallback(async () => {
    const newStatus = isActive === 1 ? 0 : 1;
    try {
      if (itemId) {
        await dispatch(updateStatus({ id: itemId, project_status: newStatus, dispatch })).unwrap();
        setIsActive(newStatus);
        setForm((prev) => ({ ...prev, project_status: newStatus }));
      }
    } catch (error) {
      setError(error?.message || "Failed to update project status.");
      console.error("Failed to update project status:", error);
    }
  }, [dispatch, itemId, isActive]);

  const isLoading = detailLoading && itemId && !projectData;
  const displayError = error || reduxError?.message || "";

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-label="Add New Project">
      <div className={styles.drawer} ref={ref}>
        <div className={styles.closeBtn} onClick={onClose} role="button" aria-label="Close">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="#000000"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 5L5 19M5 5L19 19" />
          </svg>
        </div>
        <div className={styles.header}>
          <h2>
            <input
              className={styles.NewProject_input}
              type="text"
              placeholder={isLoading ? "Loading..." : "New Project"}
              name="project_name"
              value={form.project_name}
              onChange={handleChange}
              disabled={isSaving || isLoading}
            />
          </h2>
          {itemId && (
            <div className={styles.toggleWrapper}>
              <span>{isActive === 1 ? "Active" : "Inactive"}</span>
              <label className={styles.switch}>
                <input
                  type="checkbox"
                  checked={isActive === 1}
                  onChange={handleToggleStatus}
                  disabled={isSaving || isLoading}
                />
                <span className={styles.slider}></span>
              </label>
            </div>
          )}
        </div>
        {displayError && <div className={styles.error}>{displayError}</div>}
        <h3>Project Details</h3>
        <div className={styles.projectDetails}>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Client Name</span>
            <span className={styles.span_}>:</span>
            <Dropdown003
              selectedValue={form.client_id}
              onSelect={(value) => handleDropdownChange("client_id", value)}
              label={isLoading ? "Loading..." : "Empty"}
              type="client"
              disabled={isSaving || isLoading}
            />
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Status</span>
            <span className={styles.span_}>:</span>
            <div className={styles.custom}>
              <DropdownStatus01
                options={statusProject}
                selectedValue={form.status}
                onSelect={handleStatusChange}
                label={isLoading ? "Loading..." : "Empty"}
                className="w-[150px]"
                disabled={isSaving || isLoading}
              />
            </div>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Start Date</span>
            <span className={styles.span_}>:</span>
            <div className={styles.customDate}>
              <CustomDatePicker
                ref={datePickerRef}
                selectedDate={form.start_date ? new Date(form.start_date) : null}
                onChange={(date) => handleDropdownChange("start_date", dayjs(date).format("YYYY-MM-DD"))}
                disabled={isSaving || isLoading}
              />
            </div>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Due Date</span>
            <span className={styles.span_}>:</span>
            <div className={styles.customDate}>
              <CustomDatePicker
                ref={datePickerRef}
                selectedDate={form.due_date ? new Date(form.due_date) : null}
                onChange={(date) => handleDropdownChange("due_date", dayjs(date).format("YYYY-MM-DD"))}
                disabled={isSaving || isLoading}
              />
            </div>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Priority</span>
            <span className={styles.span_}>:</span>
            <div className={styles.custom}>
              <DropdownStatus01
                options={projectPriority}
                selectedValue={form.priority}
                onSelect={(value) => handleDropdownChange("priority", value)}
                label={isLoading ? "Loading..." : "Empty"}
                className="w-[150px]"
                disabled={isSaving || isLoading}
              />
            </div>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Project Leader</span>
            <span className={styles.span_}>:</span>
            <Dropdown003
              key={form.project_leader}
              options={usersList}
              selectedValue={form.project_leader}
              onSelect={(value) => handleDropdownChange("project_leader", value)}
              label={
                isLoading
                  ? "Loading..."
                  : form.project_leader
                  ? usersList.find((user) => String(user.id) === form.project_leader)?.name || "User Not Found"
                  : "Empty"
              }
              type="employee"
              disabled={isSaving || isLoading}
            />
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Team</span>
            <span className={styles.span_}>:</span>
            <Dropdown002
              selectedValues={form.team || []}
              onSelect={(value) => handleDropdownChange("team", value)}
              label={isLoading ? "Loading..." : "Empty"}
              disabled={isSaving || isLoading}
            />
          </div>
          {dynamicFields.map((field, index) => (
            <div key={field.id} className={styles.dynamicField}>
              <button
                className={styles.crossButton}
                onClick={() => setDynamicFields((prev) => prev.filter((_, i) => i !== index))}
                title="Remove"
                disabled={isSaving || isLoading}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="#4a4a4a"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 5L5 19M5 5L19 19" />
                </svg>
              </button>
              <input
                className={styles.labelInput}
                placeholder="Label"
                value={field.label}
                onChange={(e) => updateLabel(index, e.target.value)}
                disabled={isSaving || isLoading}
              />
              <span className={styles.span_}>:</span>
              {field.type === "Text" && (
                <input
                  type="text"
                  className={styles.input_p}
                  value={field.value}
                  onChange={(e) => updateDynamicFieldValue(index, e.target.value)}
                  placeholder={isLoading ? "Loading..." : "Empty"}
                  disabled={isSaving || isLoading}
                />
              )}
              {field.type === "Number" && (
                <input
                  type="number"
                  className={styles.input_p}
                  value={field.value}
                  onChange={(e) => updateDynamicFieldValue(index, e.target.value)}
                  placeholder={isLoading ? "Loading..." : "Empty"}
                  disabled={isSaving || isLoading}
                />
              )}
              {field.type === "Tags" && (
                <div className={styles.tagInputWrapper}>
                  <div className={styles.tagList}>
                    {Array.isArray(field.value) && field.value.length > 0 ? (
                      field.value.map((tag, tagIndex) => (
                        <div key={tagIndex} className={styles.tag}>
                          <span>{tag}</span>
                          <button
                            className={styles.removeTag}
                            onClick={() => {
                              const updatedTags = [...field.value];
                              updatedTags.splice(tagIndex, 1);
                              updateDynamicFieldValue(index, updatedTags);
                            }}
                            disabled={isSaving || isLoading}
                          >
                            &times;
                          </button>
                        </div>
                      ))
                    ) : (
                      <span className="opacity-50 mt-[6px]">{isLoading ? "Loading..." : "Empty"}</span>
                    )}
                  </div>
                  <input
                    type="text"
                    className={styles.tagInput}
                    placeholder="Add a tag"
                    onKeyDown={(e) => {
                      if ([" ", "Enter"].includes(e.key)) {
                        e.preventDefault();
                        const newTag = e.target.value.trim();
                        if (newTag) {
                          const newTags = [...(Array.isArray(field.value) ? field.value : []), newTag];
                          updateDynamicFieldValue(index, newTags);
                          e.target.value = "";
                        }
                      }
                    }}
                    disabled={isSaving || isLoading}
                  />
                </div>
              )}
              {field.type === "Files & Media" && (
                <div className={styles.custom}>
                  <div className={styles.uploadContainer}>
                    <UserProfileImageUpload
                      formData={form}
                      setFormData={setForm}
                      fieldName="media_upload"
                      setError={setError}
                      multiple={true}
                      existingFiles={field.value}
                      onFilesChange={(newUrls) => updateDynamicFieldValue(index, newUrls)}
                      disabled={isSaving || isLoading}
                    />
                  </div>
                </div>
              )}
              {field.type === "URLs" && (
                <input
                  type="url"
                  className={styles.input_p}
                  placeholder={isLoading ? "Loading..." : "Empty"}
                  value={field.value}
                  onChange={(e) => updateDynamicFieldValue(index, e.target.value)}
                  disabled={isSaving || isLoading}
                />
              )}
            </div>
          ))}
          <button className={styles.addPropBtn} disabled={isSaving || isLoading}>
            <AddProperty
              options={projectAddProperty.filter((opt) =>
                opt === "Text" ? true : !dynamicFields.some((field) => field.type === opt)
              )}
              selectedValue={selectedPropertyType}
              onSelect={(value) => {
                setSelectedPropertyType(value);
                handleAddProperty(value);
              }}
              label={isLoading ? "Loading..." : selectedPropertyType || "+ Add A Property"}
              disabled={isSaving || isLoading}
            />
          </button>
        </div>
        <div className={styles.saveButtonWrapper}>
          {userData?.is_client == 0 && (
            <button
              className={`${styles.saveButton} ${isSaving ? styles.saving : ""}`}
              onClick={handleSave}
              disabled={isSaving || isLoading}
            >
              {isSaving ? "Saving..." : itemId ? "Update Project" : "Save Project"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddProject;