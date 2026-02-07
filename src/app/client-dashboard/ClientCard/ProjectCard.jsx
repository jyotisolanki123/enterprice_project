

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
        <h2>My Assigned Projects</h2>
        <Dropdown07
          options={projectList}
          selectedValue={selectedProjectId}
          onSelect={handleDropdownChange}
          label="Projects"
          type="project"
        />
      </div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.titleRow}>
              <h3>{countsDetails?.project?.project_name || "No Project Selected"}</h3>
              <span className={`${styles.status} ${styles[countsDetails?.project?.status?.toLowerCase() || ""]}`}>
                {countsDetails?.project?.status || ""}
              </span>
            </div>
            {/* <div className={styles.progressRow}>
              <label>Project Completion</label>
              <div className={styles.progressBarFlex}>
                <div className={styles.progressBarWrapper}>
                  <div
                    className={styles.progressBar}
                    style={{ width: `${countsDetails?.project?.completion_percentage || 0}%` }}
                  ></div>
                </div>
                <span className={styles.progressPercent}>
                  {countsDetails?.project?.completion_percentage || 0}%
                </span>
              </div>
            </div> */}
          </div>
          <div className={styles.infoGrid}>
            <div className={styles.infoBox}>
              <span className={styles.label}>Priority</span> 
              <span className={styles.value}>{countsDetails?.project?.priority || "N/A"}</span>
            </div>
            <div className={styles.infoBox}>
              <span className={styles.label}>Project Stage</span>
              <span className={styles.value}>{countsDetails?.project?.stage || "N/A"}</span>
            </div>
            <div className={styles.infoBox}>
              <span className={styles.label}>Project Leader</span>
              <span className={styles.value}>{countsDetails?.project?.project_leader_name || "N/A"}</span>
            </div>
            <div className={styles.infoBox}>
              <span className={styles.label}>Starting Date</span>
              <span className={styles.value}>
                {countsDetails?.project?.start_date
                  ? formatDate(countsDetails?.project?.start_date)
                  : "N/A"}
              </span>
            </div>
            <div className={styles.infoBox}>
              <span className={styles.label}>Due Date</span>
              <span className={styles.value}>
                {countsDetails?.project?.due_date
                  ? formatDate(countsDetails?.project?.due_date)
                  : "N/A"}
              </span>
            </div>
            <div className={styles.infoBox}>
              <span className={styles.label}>Team</span>
              <span className={styles.value}>
                {countsDetails?.project?.team_member
                  ?.map((lead) => `${lead.first_name} ${lead.last_name || ""}`)
                  .join(", ") || "N/A"}
              </span>
            </div>
          </div>
          <div className={styles.description}>
            <h3>Description</h3>
            <p>{countsDetails?.project?.description || "No description available."}</p>
          </div>
        </div>
        <div className={styles.dashboard}>
          <Dashboard countsDetails={countsDetails} />
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;