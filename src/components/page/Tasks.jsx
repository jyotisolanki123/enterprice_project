
"use client";

// import React, { useEffect, useState, memo } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import KanBanView from "../common/KanBanView/KanBanView";
// import Dropdown01 from "../common/Dropdown/Dropdown01";
// import { formatDate, projectPriority2, statusProject2, taskView } from "../common/Helper/Helper";
// import { OtherIcons } from "@/assests/icons";
// import { Drawer001 } from "../common/Drawer/Drawer01";
// import { fetchProjectTaskDetails, fetchProjectTasks } from "@/app/store/projectSlice";
// import { useDebounceSearch } from "../common/Helper/HelperFunction";
// import SearchComponent from "../common/SearchComponent/SearchComponent";
// import { Tooltip, Skeleton } from "@mui/material";
// import Pagenation from "../common/Pagenation/Pagenation";
// import TruncatedTooltipText from "../common/TruncatedTooltipText/TruncatedTooltipText";
// import SortBy from "../common/Sort/SortBy";
// import DataNotFound from "../common/DataNotFound/DataNotFound";
// import useUserData from "../common/Helper/useUserData";
// import AddNewTask from "@/app/project/add-task/page";
import toast from "react-hot-toast";
import React, { useEffect, useState, memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { OtherIcons } from "@/assests/icons";
import { fetchProjectTaskDetails, fetchProjectTasks } from "@/app/store/projectSlice";
import { Tooltip } from "@mui/material";
import Pagenation from '@/components/common/Pagenation/Pagenation';
import AddNewTask from "@/app/project/add-task/page";
import toast from "react-hot-toast";
import KanBanView from "@/components/common/KanBanView/KanBanView";
import { formatDate, projectPriority2, statusProject, statusProject2, taskView } from "@/components/common/Helper/Helper";
import { useDebounceSearch } from "@/components/common/Helper/HelperFunction";
import SearchComponent from "@/components/common/SearchComponent/SearchComponent";
import TruncatedTooltipText from "@/components/common/TruncatedTooltipText/TruncatedTooltipText";
import SortBy from "@/components/common/Sort/SortBy";
import DataNotFound from "@/components/common/DataNotFound/DataNotFound";
import useUserData from "@/components/common/Helper/useUserData";
import Dropdown01 from "@/components/common/Dropdown/Dropdown01";
import  { Drawer001 } from "@/components/common/Drawer/Drawer01";

const statusStyles = {
  "To Do": "text-white bg-[#6C757D]",
  "In Progress": "text-white bg-[#CA9700]",
  "On Hold": "text-white bg-[#FF9F43]",
  Completed: "text-white bg-[#008053]",
  Canceled: "text-white bg-[#DC3545]",
};

const Tasks = ({ itemId }) => {
  const dispatch = useDispatch();
  const userData = useUserData();

  // Redux selectors
  const projectLoading = useSelector((state) => state.project?.taskListLoading);
  const projectTaskListData = useSelector((state) => state.project?.taskList || []);
  const totalCount = useSelector((state) => state.project?.total || 0);
  const taskDetailsData = useSelector((state) => state.project?.projectTaskDetails?.data);

  // Consolidated state
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    search: "",
  });
  const [selectedView, setSelectedView] = useState("List");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isDrawerOpen1, setIsDrawerOpen1] = useState(false);
  const [itemId2, setItemId2] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedSortBy, setSelectedSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState(1);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [searchTrigger, setSearchTrigger] = useState(0);

  // Debug logging
  useEffect(() => {
    console.log("Selected View:", selectedView);
    console.log("Task List Data:", projectTaskListData);
  }, [selectedView, projectTaskListData]);

  // Map tasks to events for Calendar
  const mapTasksToEvents = (tasks) => {
    if (!tasks || !Array.isArray(tasks)) {
      console.warn("projectTaskListData is empty or invalid");
      return [];
    }
    return tasks.map((task) => ({
      id: String(task.id || Date.now() + Math.random()),
      title: task.task_title || "Untitled",
      start: task.start_date ? new Date(task.start_date) : new Date(),
      end: task.due_date ? new Date(task.due_date) : new Date(),
      status: task.status || "To Do",
      priority: task.priority || "Medium",
      team: task.team_leaders?.map((lead) => 
        `${lead.first_name}${lead.last_name ? ` ${lead.last_name}` : ""}`.trim()
      ) || [],
    }));
  };

  // Debounce search
  const debouncedSearch = useDebounceSearch(() => {
    setSearchTrigger((prev) => prev + 1);
  }, 300);

  const updateFilters = (key, value) => {
    setFilters((prev) => {
      if (prev[key] === value) return prev;
      return { ...prev, [key]: value };
    });
    setCurrentPage(1);
    debouncedSearch();
  };

  // Fetch tasks
  useEffect(() => {
    if (!itemId) {
      console.error("itemId is missing");
      // toast.error("Project ID is missing");
      return;
    }

    const sendData = {
      project_id: Number(itemId),
      limit: itemsPerPage,
      page: currentPage,
      ...filters,
      ...(selectedSortBy ? { sort_by: selectedSortBy, sort_order: sortOrder } : {}),
    };

    console.log("Fetching tasks with:", sendData);
    dispatch(fetchProjectTasks(sendData))
      .unwrap()
      .then(() => {
        console.log("Tasks fetched successfully");
        setDataLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch tasks:", error);
        toast.error(
          "Failed to fetch tasks: " + (error?.message || "Unknown error")
        );
        setDataLoading(false);
      });
  }, [dispatch, itemId, currentPage, itemsPerPage, searchTrigger, filters, selectedSortBy, sortOrder]);

  // Fetch task details
  useEffect(() => {
    if (itemId2) {
      dispatch(fetchProjectTaskDetails(itemId2));
    }
  }, [dispatch, itemId2]);

  // Reset page if no data
  useEffect(() => {
    if (projectTaskListData?.length === 0 && currentPage > 1 && !projectLoading) {
      setCurrentPage(1);
    }
  }, [projectTaskListData, currentPage, projectLoading]);

  // Handle add task
  const handleAddTask = () => {
    if (!itemId) return;
    localStorage.setItem("itemId", itemId);
    setSelectedId(null);
    setShowPopup(true);
  };

  // Handle row click
  const handleRowClick = (id) => {
    setSelectedId(id);
    setShowPopup(true);
  };

  // Memoized TaskList
  const TaskList = memo(({ tasks }) => (
    <table className="global-table">
      <thead>
        <tr>
          <th className="flex gap-3 items-center">
            Task Name
            <SortBy
              setSearchTrigger={() => {
                setCurrentPage(1);
                setSearchTrigger((prev) => prev + 1);
              }}
              selectedSortBy={selectedSortBy}
              setSelectedSortBy={setSelectedSortBy}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              sortOptions="task_title"
            />
          </th>
          <th>STATUS</th>
          <th>START DATE</th>
          <th>DUE DATE</th>
          <th>TEAM</th>
          <th>PRIORITY</th>
        </tr>
      </thead>
      <tbody>
        {tasks?.length > 0 ? (
          tasks.map((task) => (
            <tr
              key={task?.id}
              onClick={() => handleRowClick(task?.id)}
              className="cursor-pointer hover:bg-gray-100"
            >
              <td>
                <TruncatedTooltipText text={String(task?.task_title || "--")} maxLength={30} />
              </td>
              <td className="rounded text-[12px] px-2 py-2 sm:px-4 sm:py-3 sm:text-[14px] text-gray-700">
                {task?.status && (
                  <span
                    className={`px-3 py-1 border rounded-md inline-block text-[12px] ${
                      statusStyles[task.status] || "text-white bg-[#0D4FA7]"
                    }`}
                  >
                    {String(task?.status || "")}
                  </span>
                )}
              </td>
              <td>{task?.start_date ? formatDate(task?.start_date) : "--"}</td>
              <td>{task?.due_date ? formatDate(task?.due_date) : "--"}</td>
              <td>
                <TruncatedTooltipText
                  text={String(
                    task?.team_leaders
                      ?.map((lead) => `${lead.first_name}${lead.last_name ? ` ${lead.last_name}` : ""}`)
                      .join(", ") || "--"
                  )}
                  maxLength={15}
                />
              </td>
              <td className="py-2 sm:py-3 px-2 sm:px-4 text-[12px] sm:text-[15px] text-gray-700">
                {task?.priority && (
                  <span
                    className={`px-3 py-1 border rounded-md inline-block text-[12px] ${
                      task.priority === "High"
                        ? "text-red-400 border-red-400"
                        : task.priority === "Medium"
                        ? "text-[#0D4FA7] border-[#0D4FA7]"
                        : task.priority === "Low"
                        ? "text-[#2c94ae] border-[#2c94ae]"
                        : "text-[#0D4FA7] border-[#0D4FA7]"
                    }`}
                  >
                    {String(task?.priority || "")}
                  </span>
                )}
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center">
              <DataNotFound />
            </td>
          </tr>
        )}
      </tbody>
    </table>
  ));

  return (
    <div>
      <AddNewTask
        isOpen={showPopup}
        onClose={() => {
          setShowPopup(false);
          setSelectedId(null);
          setSearchTrigger((prev) => prev + 1);
        }}
        selectedId={selectedId}
        itemId={itemId}
      />

      <div className="w-full h-[44px] mt-6 flex justify-between items-center px-2 sm:px-4">
        <div className="flex items-center gap-2">
          <p className="text-[20px] sm:text-[30px] leading-[32px] tracking-[-1.5px] text-gray-800">
            All Tasks List
          </p>
          <p className="font-bold p-2 rounded-full text-[10.16px] leading-[12.19px] text-[#400F6F] mt-3 bg-[#f0e7fa] flex items-center justify-center w-fit h-[10px]">
            {String(totalCount || 0)} total
          </p>
          <Tooltip title="Reload" placement="bottom">
            <button
              className={`mt-[6px] hover:cursor-pointer ${projectLoading ? "rotate_01" : ""}`}
              onClick={() => setSearchTrigger((prev) => prev + 1)}
            >
              {OtherIcons?.refresh_svg}
            </button>
          </Tooltip>
        </div>

        <div className="hidden min-[950px]:flex gap-6 items-center">
          <Dropdown01
            options={taskView}
            selectedValue={selectedView}
            onSelect={(value) => {
              setSelectedView(value);
              setCurrentPage(1);
            }}
            label="View"
            icon={OtherIcons.view_svg}
          />
          {selectedView === "List" && (
            <>
              <Dropdown01
                options={statusProject2}
                selectedValue={filters.status}
                onSelect={(value) => updateFilters("status", value)}
                label="Status"
                icon={OtherIcons.user_svg}
              />
              <Dropdown01
                options={projectPriority2}
                selectedValue={filters.priority}
                onSelect={(value) => updateFilters("priority", value)}
                label="Priority"
                icon={OtherIcons.user_svg}
              />
              <SearchComponent
                onSearch={(term) => updateFilters("search", term)}
                placeholder="Search By Using Task Title..."
                section={searchTrigger}
              />
            </>
          )}
          <div className="w-[1px] h-[40px] bg-gray-400 opacity-40" />
          {userData?.is_client !== 1 && (
            <Tooltip title="Add Task" arrow>
              <button
                className="w-full h-[44px] bg-[#048339] text-white rounded-lg flex items-center justify-center text-[16px] px-4"
                onClick={handleAddTask}
                disabled={!itemId}
              >
                + New Task
              </button>
            </Tooltip>
          )}
        </div>

        <div className="flex gap-2 min-[950px]:hidden">
          <SearchComponent
            onSearch={(term) => updateFilters("search", term)}
            placeholder="Search By Using Task Title..."
            section={searchTrigger}
          />
          <Tooltip title="Filter" arrow>
            <button
              className="min-[950px]:hidden w-[44px] h-[44px] border border-gray-300 hover:ring-2 hover:ring-purple-200 hover:border-purple-500 bg-gray-100 text-gray-600 rounded-lg flex items-center justify-center text-2xl"
              onClick={() => setIsFilterOpen(true)}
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
                  d="M4 11L4 21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19 13L19 21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19 3L19 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.5 3L11.5 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 3L4 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.5 19L11.5 21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 9.5C2 9.03406 2 8.80109 2.07612 8.61732C2.17761 8.37229 2.37229 8.17761 2.61732 8.07612C2.80109 8 3.03406 8 3.5 8H4.5C4.96594 8 5.19891 8 5.38268 8.07612C5.62771 8.17761 5.82239 8.37229 5.92388 8.61732C6 8.80109 6 9.03406 6 9.5C6 9.96594 6 10.1989 5.92388 10.3827C5.82239 10.6277 5.62771 10.8224 5.38268 10.9239C5.19891 11 4.96594 11 4.5 11H3.5C3.03406 11 2.80109 11 2.61732 10.9239C2.37229 10.8224 2.17761 10.6277 2.07612 10.3827C2 10.1989 2 9.96594 2 9.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 11.5C17 11.0341 17 10.8011 17.0761 10.6173C17.1776 10.3723 17.3723 10.1776 17.6173 10.0761C17.8011 10 18.0341 10 18.5 10H19.5C19.9659 10 20.1989 10 20.3827 10.0761C20.6277 10.1776 20.8224 10.3723 20.9239 10.6173C21 10.8011 21 11.0341 21 11.5C21 11.9659 21 12.1989 20.9239 12.3827C20.8224 12.6277 20.6277 12.8224 20.3827 12.9239C20.1989 13 19.9659 13 19.5 13H18.5C18.0341 13 17.8011 13 17.6173 12.9239C17.3723 12.6277 17.1776 12.6277 17.0761 12.3827C17 12.1989 17 11.9659 17 11.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.5 14.5C9.5 14.0341 9.5 13.8011 9.57612 13.6173C9.67761 13.3723 9.87229 13.1776 10.1173 13.0761C10.3011 13 10.5341 13 11 13H12C12.4659 13 12.6989 13 12.8827 13.0761C13.1277 13.1776 13.3224 13.3723 13.4239 13.6173C13.5 13.8011 13.5 14.0341 13.5 14.5C13.5 14.9659 13.5 15.1989 13.4239 15.3827C13.3224 15.6277 13.1277 15.8224 12.8827 15.9239C12.6989 16 12.4659 16 12 16H11C10.5341 16 10.3011 16 10.1173 15.9239C9.87229 15.6277 9.67761 15.6277 9.57612 15.3827C9.5 15.1989 9.5 14.9659 9.5 14.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </Tooltip>
        </div>

        <div
          className={`fixed mt-20 top-0 right-0 w-[250px] h-full bg-white shadow-lg transform 
          ${isFilterOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 ease-in-out md:hidden`}
        >
          <button
            className="absolute top-4 right-4 text-2xl"
            onClick={() => setIsFilterOpen(false)}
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
                d="M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="mt-16 flex flex-col gap-4 px-4">
            <Dropdown01
              options={taskView}
              selectedValue={selectedView}
              onSelect={(value) => {
                setSelectedView(value);
                setCurrentPage(1);
              }}
              label="View"
              icon={OtherIcons.view_svg}
            />
            <Dropdown01
              options={statusProject2}
              selectedValue={filters.status}
              onSelect={(value) => updateFilters("status", value)}
              label="Status"
              icon={OtherIcons.user_svg}
            />
            <Dropdown01
              options={projectPriority2}
              selectedValue={filters.priority}
              onSelect={(value) => updateFilters("priority", value)}
              label="Priority"
              icon={OtherIcons.user_svg}
            />
            {userData?.is_client !== 1 && (
              <Tooltip title="Add Task" arrow>
                <button
                  className="w-full h-[44px] bg-[#048339] text-white rounded-lg flex items-center justify-center text-[16px] px-4"
                  onClick={handleAddTask}
                  disabled={!itemId}
                >
                  + New Task
                </button>
              </Tooltip>
            )}
          </div>
        </div>
      </div>

      {dataLoading ? (
        <div className="mt-6">
          {/* <Skeleton variant="rectangular" width="100%" height={400} /> */}
        </div>
      ) : (
        <div className="max-w-full overflow-x-auto mt-6 overflow-y-auto">
          {selectedView === "List" && (
            <>
              <TaskList tasks={projectTaskListData} />
              {projectTaskListData?.length > 0 && (
                <Pagenation
                  totalCount={totalCount}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  itemsPerPage={itemsPerPage}
                  setItemsPerPage={setItemsPerPage}
                  setSearchCall={setSearchTrigger}
                />
              )}
            </>
          )}
          {selectedView === "Kanban" && (
            <KanBanView
              tasks={projectTaskListData}
              setSelectedId={setSelectedId}
              setShowPopup={setShowPopup}
              setItemId2={setItemId2}
              setIsDrawerOpen1={setIsDrawerOpen1}
              itemId={itemId}
              fetchTasks={() => setSearchTrigger((prev) => prev + 1)}
              dataLoading={dataLoading} // Pass dataLoading
              setDataLoading={setDataLoading} // Pass setDataLoading
            />
          )}
        </div>
      )}

      <Drawer001
        isOpen={isDrawerOpen1}
        setIsDrawerOpen={setIsDrawerOpen1}
        itemId2={itemId}
        itemId={itemId2}
        details={taskDetailsData}
        projectLoading={projectLoading}
      />
    </div>
  );
};

export default Tasks;