import React, { useEffect, useState } from "react";
import styles from "./NotificationCard.module.scss";
import { FaFilePdf } from "react-icons/fa";
import DashboardBar from "./cart-Dashboard/DashboardBar";
import { useDispatch, useSelector } from "react-redux";
import { fetchCountsDetails, fetchProjectsList } from "@/app/store/adminDashboardSlice";
import { fetchNotification } from "@/app/store/notificationSlice";

const NotificationCard = ({ user_id = 0 }) => {
  const dispatch = useDispatch();
  const projectList = useSelector((state) => state?.adminDashboard?.projectlist?.data || []);
  const countsDetails = useSelector((state) => state?.adminDashboard?.adminDetails?.data || {});
  const notifications = useSelector((state) =>
    Array.isArray(state?.notification?.list)
      ? state.notification.list
      : Array.isArray(state?.notification?.list?.data)
        ? state.notification.list.data
        : []
  );
  const notificationLoading = useSelector((state) => state?.notification?.loading);
  const notificationError = useSelector((state) => state?.notification?.error);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Fetch project list and notifications on mount
  useEffect(() => {
    console.log("NotificationCard user_id:", user_id); // For debugging
    dispatch(fetchProjectsList({ user_id }));
    dispatch(fetchNotification({ user_id }));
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

  return (
    <div className={styles.NotificationCard}>
      <div className={styles.notificationContainer}>
        <div className={styles.header}>
          <span>Notifications</span>
          <select>
            <option>Today</option>
          </select>
        </div>
        <div className={styles.notificationList}>
          {notificationError ? (
            <p className="text-red-500 text-sm">Error: {notificationError}</p>
          ) : notificationLoading ? (
            <div>Loading notifications...</div>
          ) : notifications.length === 0 ? (
            <div>No notifications available</div>
          ) : (
            notifications.map((note, index) => (
              <div key={note.id || index} className={styles.notificationItem}>
                <div className={styles.notificationText}>
                  <span>{note.heading || note.message || "No title"}</span>
                  {note.body && <p>{note.body}</p>}
                  {note.type === "pdf" && (
                    <div className={styles.pdfBlock}>
                      <FaFilePdf className={styles.pdfIcon} />
                      <span>{note.file || "No file name"}</span>
                    </div>
                  )}
                </div>
                <div className={styles.time}>
                  {note.created_at
                    ? new Date(note.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : note.time || "No time available"}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <div className={styles.DashboardBar}>
        <DashboardBar countsDetails={countsDetails} />
      </div>
    </div>
  );
};

export default NotificationCard;