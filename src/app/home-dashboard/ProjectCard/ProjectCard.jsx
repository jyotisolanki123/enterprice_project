


import React, { useEffect, useState } from "react";
import styles from "./ProjectCard.module.scss";
import Dashboard from "./cart-Dashboard/Dashboard";
import { Dropdown07 } from "@/components/common/Dropdown/Dropdown07";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCountsDetails,
  fetchProjectsList,
} from "@/app/store/adminDashboardSlice";
import { formatDate } from "@/components/common/Helper/Helper";

const ProjectCard = ({ user_id = 0 }) => {
  const dispatch = useDispatch();
  const projectList = useSelector((state) => state?.adminDashboard?.projectlist?.data || []);
  const countsDetails = useSelector((state) => state?.adminDashboard?.adminDetails?.data || {});
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Fetch project list on mount
  useEffect(() => {
    dispatch(fetchProjectsList({ user_id }));
  }, [dispatch, user_id]);

  // Set default project ID when projectList is loaded
  useEffect(() => {
    if (projectList?.length && selectedProjectId === null) {
      setSelectedProjectId(projectList[0]?.id);
    }
  }, [projectList, selectedProjectId]);

  // Fetch counts details when selectedProjectId changes
  useEffect(() => {
    if (selectedProjectId) {
      dispatch(fetchCountsDetails({ project_id: selectedProjectId, user_id }));
    }
  }, [selectedProjectId, dispatch, user_id]);

  // Handle dropdown selection
  const handleDropdownChange = (value) => {
    setSelectedProjectId(value);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>All projects</h2>
        <Dropdown07
          options={projectList}
          selectedValue={selectedProjectId}
          onSelect={handleDropdownChange}
          label="Projects"
          type="project"
        />
      </div>

      <div className={styles.card}>
        <div className={styles.card_head}>
          <div className={styles.titleRow}>
            <h3>{countsDetails?.project?.project_name || "No Project Selected"}</h3>
            <span className={styles.status}>{countsDetails?.project?.status || ""}</span>
          </div>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoBox}>
            <p>Priority</p>: <strong>{countsDetails?.project?.priority || ""}</strong>
          </div>
          <div className={styles.infoBox}>
            <p>Project Leader</p>: <strong>{countsDetails?.project?.project_leader_name || ""}</strong>
          </div>
          <div className={styles.infoBox}>
            <p>Starting Date</p>:{" "}
            <strong>
              {countsDetails?.project?.start_date
                ? formatDate(countsDetails?.project?.start_date)
                : ""}
            </strong>
          </div>
          <div className={styles.infoBox}>
            <p>Due Date</p>:{" "}
            <strong>
              {countsDetails?.project?.due_date
                ? formatDate(countsDetails?.project?.due_date)
                : ""}
            </strong>
          </div>
          <div className={styles.infoBox}>
            <p>Team</p>:{" "}
            <strong>
              {countsDetails?.project?.team_member
                ?.map((lead) => `${lead.first_name} ${lead.last_name || ""}`)
                .join(", ") || ""}
            </strong>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Dashboard countsDetails={countsDetails} />
      </div>
    </div>
  );
};

export default ProjectCard;


// import React, { useEffect, useState } from "react";
// import styles from "./ProjectCard.module.scss";
// import Dashboard from "./cart-Dashboard/Dashboard";
// import { Dropdown07 } from "@/components/common/Dropdown/Dropdown07";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchCountsDetails,
//   fetchProjectsList,
// } from "@/app/store/adminDashboardSlice";
// import { formatDate } from "@/components/common/Helper/Helper";

// const ProjectCard = ({ user_id = 0 }) => {
//   const dispatch = useDispatch();
//   const projectList = useSelector((state) => state?.adminDashboard?.projectlist?.data || []);
//   const countsDetails = useSelector((state) => state?.adminDashboard?.adminDetails?.data || {});
//   const [selectedProjectId, setSelectedProjectId] = useState(null);

//   // Fetch project list on mount
//   useEffect(() => {
//     dispatch(fetchProjectsList({ user_id }));
//   }, [dispatch, user_id]);

//   // Set default project ID when projectList is loaded
//   useEffect(() => {
//     if (projectList?.length && selectedProjectId === null) {
//       setSelectedProjectId(projectList[0]?.id);
//     }
//   }, [projectList, selectedProjectId]);

//   // Fetch counts details when selectedProjectId changes
//   useEffect(() => {
//     if (selectedProjectId) {
//       dispatch(fetchCountsDetails({ project_id: selectedProjectId, user_id }));
//     }
//   }, [selectedProjectId, dispatch, user_id]);

//   // Handle dropdown selection
//   const handleDropdownChange = (value) => {
//     setSelectedProjectId(value);
//   };

//   // If no projects are available, render a message
//   if (!projectList?.length) {
//     return (
//       <div className={styles.container}>
//         <div className={styles.header}>
//           <h2>All projects</h2>
//         </div>
//         <div className={styles.noProjects}>
//           <p>No projects available</p>
//         </div>
//       </div>
//     );
//   }

//   // Render project details when projects are available
//   return (
//     <div className={styles.container}>
//       <div className={styles.header}>
//         <h2>All projects</h2>
//         <Dropdown07
//           options={projectList}
//           selectedValue={selectedProjectId}
//           onSelect={handleDropdownChange}
//           label="Projects"
//           type="project"
//         />
//       </div>

//       <div className={styles.card}>
//         <div className={styles.card_head}>
//           <div className={styles.titleRow}>
//             <h3>{countsDetails?.project?.project_name || "No Project Selected"}</h3>
//             <span className={styles.status}>{countsDetails?.project?.status || ""}</span>
//           </div>
//         </div>

//         <div className={styles.infoGrid}>
//           <div className={styles.infoBox}>
//             <p>Priority</p>: <strong>{countsDetails?.project?.priority || ""}</strong>
//           </div>
//           <div className={styles.infoBox}>
//             <p>Project Leader</p>: <strong>{countsDetails?.project?.project_leader_name || ""}</strong>
//           </div>
//           <div className={styles.infoBox}>
//             <p>Starting Date</p>:{" "}
//             <strong>
//               {countsDetails?.project?.start_date
//                 ? formatDate(countsDetails?.project?.start_date)
//                 : ""}
//             </strong>
//           </div>
//           <div className={styles.infoBox}>
//             <p>Due Date</p>:{" "}
//             <strong>
//               {countsDetails?.project?.due_date
//                 ? formatDate(countsDetails?.project?.due_date)
//                 : ""}
//             </strong>
//           </div>
//           <div className={styles.infoBox}>
//             <p>Team</p>:{" "}
//             <strong>
//               {countsDetails?.project?.team_member
//                 ?.map((lead) => `${lead.first_name} ${lead.last_name || ""}`)
//                 .join(", ") || ""}
//             </strong>
//           </div>
//         </div>
//       </div>

//       <div>
//         <Dashboard countsDetails={countsDetails} />
//       </div>
//     </div>
//   );
// };

// export default ProjectCard;