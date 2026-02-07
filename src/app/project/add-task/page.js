// "use client"
// import { addProjectTask, fetchProjectTaskDetails } from '@/app/store/projectSlice'
// import { OtherIcons } from '@/assests/icons'
// import FileUpload from '@/components/common/Attachments/FileUpload'
// import CustomDatePicker from '@/components/common/DatePicker/CustomDatePicker'
// import { Dropdown001 } from '@/components/common/Dropdown/Dropdown01'
// import { Dropdown002, Dropdown0023 } from '@/components/common/Dropdown/Dropdown02'
// import useMasterData from '@/components/common/Helper/usemasterData'
// import { ScreenFreezeLoader } from '@/components/common/Loader/Loader'
// import LayOut from '@/components/LayOut'
// import { CircleX } from 'lucide-react'
// import { useRouter } from 'next/navigation'
// import { useEffect, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'

// const AddTask = () => {
//     const router = useRouter()
//     const dispatch = useDispatch();

//     const departmentOptions = useMasterData("44")
//     const projectPriority = useMasterData("47")
//     const taskType = useMasterData("49")
//     const createIssue=useMasterData("68")
//     const taskVisibility = useMasterData("52")
//     const taskPlatform = useMasterData("58")
//     const frontendTaskType = useMasterData("59")
//     const backendTaskType = useMasterData("60")
//     const serverTaskType = useMasterData("61")
//     const uiTaskType = useMasterData("62")
//     const addTaskLoading = useSelector((state) => state.project);
//     const projectLoading = useSelector((state) => state.project);

//     const [itemId2, setStoredValue] = useState(null);
//     useEffect(() => {
//         if (typeof window !== "undefined") {
//             const storedId = localStorage.getItem("itemId");
//             if (storedId) {
//                 setStoredValue(storedId); // Update itemId2
//             }
//         }
//     }, []);


//     const [itemId, setItemId] = useState(null);
//     const [isEditMode, setIsEditMode] = useState(false);
//     useEffect(() => {
//         if (typeof window !== "undefined") {
//             const params = new URLSearchParams(window.location.search);
//             setItemId(params.get("id"));
//             setIsEditMode(params.get("edit") === "true"); // Convert string to boolean
//         }
//     }, []);

//     const taskDetailsData = useSelector((state) => state.project?.projectTaskDetails?.data);
//     useEffect(() => {
//         if (itemId) {
//             dispatch(fetchProjectTaskDetails(itemId));
//         }
//     }, [dispatch, itemId]);


//     const [formData, setFormData] = useState({
//         project_id: null,
//         task_title: "",
//         task_type: "",
//         due_date: "",
//         priority: "",
//         department: "",
//         team: "",
//         link: "",
//         visibility: "",
//         description: "",
//         platform: "",
//         attachment: [],
//     })

//     const [errors, setErrors] = useState({
//         task_title: false,

//     })
//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prevState => ({
//             ...prevState,
//             [name]: value
//         }))
//         setErrors((prevData) => ({
//             ...prevData,
//             [name]: false,
//         }));
//     }
//     const handleDropdownChange = (field, value) => {
//         setFormData(prevState => ({
//             ...prevState,
//             [field]: value
//         }))
//     }

//     useEffect(() => {
//         if (itemId2) {
//             setFormData(prev => ({ ...prev, project_id: Number(itemId2) }));
//         }
//     }, [itemId2]);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         let newErrors = {
//             task_title: formData?.task_title ? false : true,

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
//                 dispatch(addProjectTask({ projectData: formData, router, itemId2, dispatch }));
//             } catch (error) {
//                 console.error("Error updating user:", error);
//             }
//         }
//     };

//     const handleClose = () => {
//         router.push(`/project/details?id=${itemId2}`)
//         localStorage.removeItem("itemId", itemId2)
//     }

//     useEffect(() => {
//         if (taskDetailsData && itemId) {
//             setFormData({
//                 id: taskDetailsData?.id,
//                 project_id: taskDetailsData?.project_id,
//                 task_title: taskDetailsData?.task_title,
//                 task_type: taskDetailsData?.task_type,
//                 due_date: taskDetailsData?.due_date,
//                 priority: taskDetailsData?.priority,
//                 department: taskDetailsData?.department,
//                 link: taskDetailsData?.link,
//                 visibility: taskDetailsData?.visibility,
//                 description: taskDetailsData?.description,
//                 platform: taskDetailsData?.platform,
//                 attachment: taskDetailsData?.attachment ? JSON.parse(taskDetailsData?.attachment) : [],
//                 team: taskDetailsData?.team_leaders?.map((item) => item?.id)
//             });
//         }
//     }, [taskDetailsData, itemId]);

    

//     return (
//         <LayOut>
//             {projectLoading?.taskDetailsLoading && (<ScreenFreezeLoader/>)}
//             <div className="flex-col pb-5 justify-center items-center mx-auto sm:flex sm:mx-0">
//                 <div className="flex justify-content-between w-full">
//                     <div className="text-[32px] text-2xl w-full ml-4 sm:ml-[7px] tracking-tight">{itemId ? "Update Task" : "Add New Task"}</div>
//                     <div className="flex  justify-end absolute right-3 top-[90px]">
//                         <button
//                             onClick={handleClose}
//                             className="text-gray-700 hover:text-black">
//                             <CircleX size={30} strokeWidth={1.5} />
//                         </button>
//                     </div>
//                 </div>
//                 <div className="h-screen justify-center items-center mx-auto sm:-mt-16 sm:flex xl:lg:-mt-[60px]">
//                     <form className="bg-white h-[656px] p-8 rounded-lg w-full mb-4 sm:w-[650px] space-y-6" onSubmit={handleSubmit}>
//                         <div className="flex-col justify-between sm:flex sm:flex-row">
//                             <label className="text-[20px] block">Task Title <span className="text-red-600">*</span></label>
//                             <div className="flex flex-col">
//                                 <input
//                                     className="border border-[#0000004D] h-10 p-2 rounded-lg text-m w-[310px] md:w-[400px] placeholder:text-gray-400 sm:ml-7 sm:w-[350px]"
//                                     type='text'
//                                     placeholder='Enter Task Title'
//                                     value={formData?.task_title ?? ""}
//                                     onChange={handleChange}
//                                     name='task_title'
//                                     autoComplete='off'
//                                 />
//                                 {errors?.task_title && (
//                                     <p className="flex text-red-500 text-sm items-center mt-1 sm:ml-7">
//                                         {OtherIcons.error_svg} <span className="ml-1">Please Enter Task Title</span>
//                                     </p>
//                                 )}
//                             </div>
//                         </div>
//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Task Platform</label>
//                             <Dropdown001
//                                 options={taskPlatform}
//                                 selectedValue={formData?.platform}
//                                 onSelect={(value) => handleDropdownChange("platform", value)}
//                                 label="Select Paltform"
//                             />
//                         </div>


//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Create Issue</label>
//                             <Dropdown001
//                                 options={createIssue}
//                                 selectedValue={formData?.task_type}
//                                 onSelect={(value) => handleDropdownChange("task_type", value)}
//                                 label="Select Task Type"
//                             />
//                         </div>


//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Due date</label>
//                             <CustomDatePicker
//                                 selectedDate={formData?.due_date}
//                                 onChange={(date) => handleDropdownChange("due_date", date)} />
//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Priority</label>
//                             <Dropdown001
//                                 options={projectPriority}
//                                 selectedValue={formData?.priority}
//                                 onSelect={(value) => handleDropdownChange("priority", value)}
//                                 label="Select Priority"
//                             />
//                         </div>

//                         {/* <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Department</label>
//                             <Dropdown001
//                                 options={departmentOptions}
//                                 selectedValue={formData?.department}
//                                 onSelect={(value) => handleDropdownChange("department", value)}
//                                 label="Select Department"
//                             />
//                         </div> */}

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Team</label>
//                             <Dropdown0023
//                                 // options={usersList}
//                                 selectedValue={formData?.team}
//                                 onSelect={(value) => handleDropdownChange("team", value)}
//                                 label="Select Team"
//                                 project_id={Number(itemId2)}
//                             />
//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Link</label>
//                             <input className="border border-gray-400 h-10 p-2 rounded-lg text-m w-[310px] md:w-[400px] placeholder:text-gray-400 sm:ml-[78px] sm:w-[350px]" type='text' placeholder='Enter Link' value={formData?.link ?? ""} name='link' onChange={handleChange} autoComplete='off' />
//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Visibility</label>
//                             <Dropdown001
//                                 options={taskVisibility}
//                                 selectedValue={formData?.visibility}
//                                 onSelect={(value) => handleDropdownChange("visibility", value)}
//                                 label="Select Who Can See"
//                             />
//                         </div>

//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Attachments</label>
//                             <FileUpload

//                                 onFilesChange={(files) => {

//                                     setFormData((prev) => ({
//                                         ...prev,
//                                         attachment: files,
//                                     }))
//                                 }

//                                 } initialFiles={formData.attachment} />

//                         </div>
//                         <div className="justify-between sm:flex">
//                             <label className="text-[20px] block">Description</label>
//                             <textarea className="border border-gray-300 h-40 p-2 rounded-lg text-m w-[310px] md:w-[400px] placeholder:text-gray-400 sm:ml-[35px] sm:w-[350px]" type='text' placeholder='Enter Description' value={formData?.description ?? ""} name='description' onChange={handleChange} autoComplete='off' />
//                         </div>

//                         <div className='justify-end w-full sm:flex mb-8'>
//                             <button
//                                 type="submit"
//                                 className="flex bg-black border border-[#0000004D] h-10 justify-center p-2 rounded-lg text-gray-100 text-m w-[310px] items-center md:w-[400px] sm:w-[350px] mb-8"
//                                 disabled={addTaskLoading?.loading}
//                             >
//                                 {addTaskLoading?.loading ? (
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
//     )
// }

// export default AddTask



"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addProjectTask,
  fetchProjectTaskDetails,
  fetchProjectTasks,
  clearProjectDetails,
} from "@/app/store/projectSlice";
import { fetchUsers } from "@/app/store/userSlice";
import ChatBox from "@/components/common/CommentBox/CommentBox";
import { AddProperty } from "@/components/common/Dropdown/Dropdown01";
import { Dropdown002 } from "@/components/common/Dropdown/Dropdown02";
import DropdownStatus01 from "@/components/common/Dropdown/DropdownStatus01";
import {
  parseJsonSafely,
  projectAddProperty,
  projectPriority,
  projectPriority3,
  statusProject,
} from "@/components/common/Helper/Helper";
import { useOutsideClick } from "@/components/common/OutsideClick/useOutsideClick";
import dayjs from "dayjs";
import styles from "../add/Project.module.scss";
import useUserData from "@/components/common/Helper/useUserData";
import { UserProfileImageUpload } from "@/components/common/Attachments/UserProfileImageUploader";
import CustomDatePicker from "@/components/common/DatePicker/CustomDatePicker";

const AddTask = ({ isOpen, onClose, selectedId, itemId }) => {
  const dispatch = useDispatch();
  const userData = useUserData();
  const createdProjectIdRef = useRef(null);
  const DatePickerRef = useRef(null);
  const { ref } = useOutsideClick(onClose, isOpen, [DatePickerRef]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [dynamicFields, setDynamicFields] = useState([]);
  const [selectedPropertyType, setSelectedPropertyType] = useState("");
  const [createdTaskId, setCreatedTaskId] = useState(null);
  const [error, setError] = useState("");

  const taskDetailsData = useSelector(
    (state) => state.project?.projectTaskDetails?.data?.data || {}
  );
  const isTaskDetailsLoading = useSelector(
    (state) => state.project?.projectTaskDetails?.loading || false
  );
  const usersList = useSelector(
    (state) => state.user?.employeeList?.data || []
  );

  const initialFormState = {
    project_id: itemId || null,
    task_title: "",
    status: "To Do",
    start_date: "",
    due_date: "",
    priority: "High",
    project_leader: "",
    team: [],
    task_type: "",
    task_json: "",
    media_upload: [],
    comment: "",
  };

  const [form, setForm] = useState(initialFormState);

  // Fetch itemId from URL as fallback
  useEffect(() => {
    if (!itemId && typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const newItemId = params.get("id");
      const parsedItemId = newItemId ? Number(newItemId) : null;
      setForm((prev) => ({ ...prev, project_id: parsedItemId }));
      console.log("Fetched itemId from URL:", parsedItemId);
    }
  }, [itemId]);

  // Reset form and states when drawer opens
  useEffect(() => {
    if (isOpen && !selectedId) {
      console.log("Create mode - Resetting form and states");
      setForm({ ...initialFormState, project_id: itemId || null });
      setDynamicFields([]);
      setCreatedTaskId(null);
      createdProjectIdRef.current = null;
      setSelectedPropertyType("");
      setError("");
      dispatch(clearProjectDetails());
    }
  }, [isOpen, itemId, selectedId, dispatch]);

  // Fetch users
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoadingUsers(true);
        await dispatch(fetchUsers({ is_employee: 1, status: 0 })).unwrap();
        console.log("Users fetched successfully");
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setError("Failed to load users. Please try again.");
      } finally {
        setIsLoadingUsers(false);
      }
    };
    if (isOpen) {
      fetchData();
    }
  }, [dispatch, isOpen]);

  // Fetch task details in edit mode
  useEffect(() => {
    if (isOpen && selectedId) {
      if (!Number.isInteger(selectedId) || selectedId <= 0) {
        console.error("Invalid selectedId:", selectedId);
        setError("Invalid task ID. Please try again.");
        return;
      }
      console.log("Fetching task details for selectedId:", selectedId);
      dispatch(fetchProjectTaskDetails(selectedId))
        .unwrap()
        .catch((error) => {
          const errorMessage =
            typeof error === "string"
              ? error
              : error?.message || "Failed to load task details. Please try again.";
          console.error("Failed to fetch task details:", error);
          setError(errorMessage);
        });
    }
  }, [dispatch, isOpen, selectedId]);

  // Populate form in edit mode
  useEffect(() => {
    if (isOpen && selectedId && taskDetailsData && Object.keys(taskDetailsData).length && usersList.length) {
      console.log("Edit mode - Populating form with taskDetailsData:", taskDetailsData);
      let mediaUpload = [];
      try {
        mediaUpload = Array.isArray(taskDetailsData?.media_upload)
          ? taskDetailsData.media_upload
          : parseJsonSafely(taskDetailsData?.media_upload) || [];
      } catch (error) {
        console.error("Failed to parse media_upload:", error);
        mediaUpload = [];
      }
      let teamIds = [];
      if (taskDetailsData?.team_leaders?.length) {
        teamIds = taskDetailsData.team_leaders
          .map((item) => String(item?.id || item?.user_id))
          .filter(Boolean);
      } else if (Array.isArray(taskDetailsData?.team)) {
        teamIds = taskDetailsData.team.map(String);
      } else if (typeof taskDetailsData?.team === "string") {
        teamIds = parseJsonSafely(taskDetailsData.team).map(String) || [];
      }

      const newForm = {
        id: taskDetailsData?.id || "",
        project_id: taskDetailsData?.project_id || itemId || "",
        task_title: taskDetailsData?.task_title || "",
        status: taskDetailsData?.status || "To Do",
        start_date: taskDetailsData?.start_date || "",
        due_date: taskDetailsData?.due_date || "",
        priority: taskDetailsData?.priority || "High",
        project_leader: taskDetailsData?.project_leader || "",
        team: teamIds,
        task_type: taskDetailsData?.task_type || "",
        task_json: taskDetailsData?.task_json || "",
        media_upload: mediaUpload,
        comment: taskDetailsData?.comment || "",
      };
      console.log("Populated form:", newForm);
      console.log("selectedId:", selectedId, "taskDetailsData.id:", taskDetailsData.id);
      setForm(newForm);

      // Parse task_json and ensure Files & Media field is included if media_upload exists
      let parsedFields = parseJsonSafely(taskDetailsData?.task_json) || [];
      if (mediaUpload.length > 0 && !parsedFields.some((field) => field.type === "Files & Media")) {
        parsedFields.push({
          id: Date.now().toString(),
          type: "Files & Media",
          label: "Files & Media",
          value: mediaUpload,
        });
      }
      setDynamicFields(parsedFields);
      setCreatedTaskId(taskDetailsData.id || selectedId);
    }
  }, [taskDetailsData, selectedId, itemId, usersList, isOpen]);

  const handleSave = useCallback(async () => {
    if (!form.task_title.trim()) {
      setError("Task title is required");
      console.log("Validation failed: Task title is empty");
      return;
    }
    if (
      form.start_date &&
      form.due_date &&
      dayjs(form.start_date).isAfter(form.due_date)
    ) {
      setError("Start date cannot be after due date");
      console.log("Validation failed: Invalid date range");
      return;
    }
    if (!itemId || isNaN(Number(itemId)) || Number(itemId) <= 0) {
      setError("Invalid or missing project ID. Please try again.");
      console.error("Invalid itemId in handleSave:", itemId);
      return;
    }
    if (!form.project_id || isNaN(Number(form.project_id)) || Number(form.project_id) <= 0) {
      setError("Invalid project ID in form. Please try again.");
      console.error("Invalid form.project_id:", form.project_id);
      return;
    }

    setError("");
    setIsSaving(true);
    const payload = {
      ...form,
      id: selectedId || createdProjectIdRef.current,
      project_id: Number(form.project_id),
      task_json: JSON.stringify(dynamicFields),
      team: JSON.stringify(form.team || []),
      media_upload: Array.isArray(form.media_upload)
        ? JSON.stringify(form.media_upload)
        : "[]",
    };

    console.log("Saving task with payload:", JSON.stringify(payload, null, 2));

    try {
      const res = await dispatch(
        addProjectTask({ projectData: payload, dispatch, itemId: Number(form.project_id) })
      ).unwrap();
      console.log("Task saved successfully, response:", res);
      const newId = res?.data?.id || res?.task?.id;
      if (newId && !createdProjectIdRef.current) {
        createdProjectIdRef.current = newId;
        setCreatedTaskId(newId);
      }
      await dispatch(
        fetchProjectTasks({ project_id: Number(form.project_id), limit: 10, page: 1 })
      ).unwrap();
      setIsSaving(false);
      onClose(true);
    } catch (error) {
      const errorMessage =
        typeof error === "string"
          ? error
          : error?.message || "Failed to save task. Please try again.";
      console.error("Error in handleSave:", error);
      setError(errorMessage);
      setIsSaving(false);
    }
  }, [dispatch, form, dynamicFields, itemId, selectedId, onClose]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  }, []);

  const handleDropdownChange = useCallback((field, value) => {
    console.log(`Dropdown changed - ${field}:`, value);
    setForm((prev) => ({
      ...prev,
      [field]: field === "team" ? (Array.isArray(value) ? value : []) : value,
    }));
    setError("");
  }, []);

  const handleAddProperty = useCallback((type) => {
    const alreadyExists = dynamicFields.some((field) => field.type === type);
    if (type !== "Text" && alreadyExists) return;

    const id = Date.now().toString();
    const label = type === "Text" ? "" : type;
    const value = type === "Tags" || type === "Files & Media" ? [] : "";

    setDynamicFields((prev) => [...prev, { id, type, label, value }]);
    setSelectedPropertyType("");
    setError("");
  }, [dynamicFields]);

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

  useEffect(() => {
    if (!isOpen) {
      console.log("Drawer closed - Resetting all states");
      setCreatedTaskId(null);
      createdProjectIdRef.current = null;
      setForm(initialFormState);
      setDynamicFields([]);
      setError("");
      setIsSaving(false);
      setIsLoadingUsers(false);
      setSelectedPropertyType("");
      dispatch(clearProjectDetails());
    }
  }, [isOpen, dispatch]);

  const dropdownLabel =
    isLoadingUsers || !usersList.length ? "Loading..." : "Select Team";

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-label="Add New Task">
      <div className={styles.drawer} ref={ref}>
        <div
          className={styles.closeBtn}
          onClick={onClose}
          role="button"
          aria-label="Close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            color="#000000"
            fill="none"
          >
            <path
              d="M19.0005 4.99988L5.00049 18.9999M5.00049 4.99988L19.0005 18.9999"
              stroke="#000000"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className={styles.header}>
          <h2>
            <input
              className={styles.NewProject_input}
              type="text"
              placeholder="New Task"
              name="task_title"
              value={form.task_title}
              onChange={handleChange}
            />
          </h2>
        </div>
        {isTaskDetailsLoading && selectedId && (
          <div className={styles.loading}>Loading task details...</div>
        )}
        {error && <div className={styles.error}>{error}</div>}
        <h3>Task Details</h3>
        <div className={styles.projectDetails}>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Task Type</span>
            <span className={styles.span_}>:</span>
            <input
              type="text"
              className={styles.input_p}
              placeholder="Empty"
              name="task_type"
              value={form.task_type}
              onChange={handleChange}
            />
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Status</span>
            <span className={styles.span_}>:</span>
            <div className={styles.custom}>
              <DropdownStatus01
                options={statusProject}
                selectedValue={form.status}
                onSelect={(value) => handleDropdownChange("status", value)}
                label="Status"
                className="w-[150px]"
                setDataLoading={() => {}}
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
                label="Empty"
                className="w-[150px]"
                setDataLoading={() => {}}
              />
            </div>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Team</span>
            <span className={styles.span_}>:</span>
            <Dropdown002
              selectedValues={form.team || []}
              onSelect={(value) => handleDropdownChange("team", value)}
              label={dropdownLabel}
              project_id={itemId}
              style={{ minWidth: "200px" }}
            />
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Start Date</span>
            <span className={styles.span_}>:</span>
            <div className={styles.customDate}>
              <CustomDatePicker
                ref={DatePickerRef}
                selectedDate={
                  form.start_date ? new Date(form.start_date) : null
                }
                onChange={(date) =>
                  handleDropdownChange(
                    "start_date",
                    date ? dayjs(date).format("YYYY-MM-DD") : ""
                  )
                }
              />
            </div>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.spanLabel}>Due Date</span>
            <span className={styles.span_}>:</span>
            <div className={styles.customDate}>
              <CustomDatePicker
                ref={DatePickerRef}
                selectedDate={form.due_date ? new Date(form.due_date) : null}
                onChange={(date) =>
                  handleDropdownChange(
                    "due_date",
                    date ? dayjs(date).format("YYYY-MM-DD") : ""
                  )
                }
              />
            </div>
          </div>
          {dynamicFields.map((field, index) => (
            <div key={field.id} className={styles.dynamicField}>
              <button
                className={styles.crossButton}
                onClick={() => {
                  setDynamicFields((prev) =>
                    prev.filter((_, i) => i !== index)
                  );
                }}
                title="Remove"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  color="#4a4a4a"
                  fill="none"
                >
                  <path
                    d="M19.0005 4.99988L5.00049 18.9999M5.00049 4.99988L19.0005 18.9999"
                    stroke="#4a4a4a"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <input
                className={styles.labelInput}
                placeholder="Label"
                value={field.label}
                onChange={(e) => updateLabel(index, e.target.value)}
              />
              <span className={styles.span_}>:</span>
              {field.type === "Text" && (
                <input
                  type="text"
                  className={styles.input_p}
                  value={field.value}
                  onChange={(e) =>
                    updateDynamicFieldValue(index, e.target.value)
                  }
                  placeholder="Empty"
                />
              )}
              {field.type === "Number" && (
                <input
                  type="number"
                  className={styles.input_p}
                  value={field.value}
                  onChange={(e) =>
                    updateDynamicFieldValue(index, e.target.value)
                  }
                  placeholder="Empty"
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
                          >
                            &times;
                          </button>
                        </div>
                      ))
                    ) : (
                      <span className="opacity-50 mt-[6px]">Empty</span>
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
                          const newTags = [...(field.value || []), newTag];
                          updateDynamicFieldValue(index, newTags);
                          e.target.value = "";
                        }
                      }
                    }}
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
                    />
                  </div>
                </div>
              )}
              {field.type === "URLs" && (
                <input
                  type="url"
                  className={styles.input_p}
                  placeholder="Enter URL"
                  value={field.value}
                  onChange={(e) =>
                    updateDynamicFieldValue(index, e.target.value)
                  }
                />
              )}
            </div>
          ))}
          <button className={styles.addPropBtn}>
            <AddProperty
              options={projectAddProperty.filter((opt) => {
                if (opt === "Text") return true;
                return !dynamicFields.some((field) => field.type === opt);
              })}
              selectedValue={selectedPropertyType}
              onSelect={(value) => {
                setSelectedPropertyType(value);
                handleAddProperty(value);
              }}
              label={selectedPropertyType || "+ Add A Property"}
            />
          </button>
        </div>
        <div className={styles.commentSection}>
          <ChatBox projectId={itemId} taskId={createdTaskId || selectedId} />
        </div>
        <div className={styles.saveButtonWrapper}>
          {userData?.is_client == 0 && (
            <button
              className={`${styles.saveButton} ${
                isSaving || isLoadingUsers ? styles.saving : ""
              }`}
              onClick={handleSave}
              disabled={isSaving || isLoadingUsers}
            >
              {isSaving
                ? "Saving..."
                : isLoadingUsers
                ? "Loading..."
                : selectedId
                ? "Update Task"
                : "Save Task"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddTask;
