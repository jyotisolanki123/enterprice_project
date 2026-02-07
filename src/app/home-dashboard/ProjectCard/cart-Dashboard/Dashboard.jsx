

"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
} from "recharts";
import "./Dashboard.scss";

const pieChartColors = {
  tasks: ["#00BCD4", "#FFC107", "#3F51B5", "#4CAF50", "#000"],
  collaborations: ["#00BCD4", "#FFC107", "#FF9800", "#4CAF50"],
  campaigns: ["#00BCD4", "#FFC107", "#FF9800", "#4CAF50"],
  social: ["#FF9800", "#3F51B5", "#4CAF50"],
};

// Custom Legend Component
const CustomLegend = (props) => {
  const { payload } = props;

  return (
    <div>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          padding: "10px 20px",
          margin: 0,
          bottom: 0,
          left: 0,
          background: "rgba(255,255,255,0.8)",
          zIndex: 99,
        }}
      >
        {payload.map((entry, index) => (
          <li
            key={`item-${index}`}
            style={{
              color: entry.color,
              fontWeight: 400,
              fontSize: "14px",
              letterSpacing: "1px",
              textTransform: "capitalize",
            }}
          >
            <span style={{ marginRight: 6 }}>⬤</span>
            {entry.value}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Dashboard = ({ countsDetails }) => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ["Tasks", "Social Media Management", "Campaigns", "Collaborations"];
  const tabKeys = ["tasks", "social", "campaigns", "collaborations"];

  // Dynamic pie data based on countsDetails
  const pieDataSets = {
    tasks: [
      { name: "To Do", value: countsDetails?.taskCounts?.task_todo_count || 0, color: "#00A5B9" },
      { name: "In Progress", value: countsDetails?.taskCounts?.task_inprogress_count || 0, color: "#FFC107" },
      { name: "Under Review", value: countsDetails?.taskCounts?.task_review_count || 0, color: "#0D4FA7" },
      { name: "Completed", value: countsDetails?.taskCounts?.task_completed_count || 0, color: "#008053" },
    ],
    social: [
      { name: "Draft", value: countsDetails?.postCounts?.post_draft_count || 0, color: "#FFC107" },
      { name: "Scheduled", value: countsDetails?.postCounts?.post_scheduled_count || 0, color: "#0D4FA7" },
      { name: "Published", value: countsDetails?.postCounts?.post_published_count || 0, color: "#008053" },
    ],
    campaigns: [
      { name: "To Do", value: countsDetails?.campaignCounts?.campaign_todo_count || 0, color: "#00A5B9" },
      { name: "In Progress", value: countsDetails?.campaignCounts?.campaign_inprogress_count || 0, color: "#FFC107" },
      { name: "On Hold", value: countsDetails?.campaignCounts?.campaign_review_count || 0, color: "#0D4FA7" },
      { name: "Completed", value: countsDetails?.campaignCounts?.campaign_completed_count || 0, color: "#008053" },
    ],
    collaborations: [
      // { name: "To Do", value: countsDetails?.collaborationCounts?.todo_count || 0, color: "#00A5B9" },
      { name: "Available", value: countsDetails?.collaborationCounts?.available_count || 0, color: "#FFC107" },
      { name: "Unavailable", value: countsDetails?.collaborationCounts?.unavailable_count || 0, color: "#FF9800" },
    ],
  };

  // Dynamic bar data based on countsDetails
  const barDataSets = {
    tasks: countsDetails?.user_task_count?.map((user) => ({
      name: user.user_name,
      todo: user.todo_count || 0,
      inprogress: user.in_progress_count || 0,
      review: user.under_review_count || 0,
      complete: user.completed_count || 0,
    })) || [],
    social: countsDetails?.user_post_count?.map((user) => ({
      name: user?.user_name,
      draft: user?.draft_count || 0,
      scheduled: user?.schedule_count || 0,
      published: user?.published_count || 0,
    })) || [],
    campaigns: countsDetails?.user_campaign_count?.map((user) => ({
      name: user.user_name,
      todo: user.todo_count || 0,
      inprogress: user.in_progress_count || 0,
      review: user.under_review_count || 0,
      complete: user.completed_count || 0,
    })) || [],
    collaborations: countsDetails?.user_collaboration_count?.map((user) => ({
      name: user.user_name,
      available: user.available_count || 0,
      unavailable: user.unavailable_count || 0,
    })) || [],
  };

  const pieData = pieDataSets[tabKeys[activeTab]];
  const barData = barDataSets[tabKeys[activeTab]] || [];
  const pieColors = pieChartColors[tabKeys[activeTab]] || [];

  const [height, setHeight] = useState(300);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1300) {
        setHeight(400);
      } else {
        setHeight(300);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const scrollChart = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      const newScroll = direction === "left" ? scrollRef.current.scrollLeft - scrollAmount : scrollRef.current.scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: newScroll, behavior: "smooth" });
    }
  };

  const checkScrollPosition = () => {
    const scrollEl = scrollRef.current;
    if (scrollEl) {
      setAtStart(scrollEl.scrollLeft <= 0);
      setAtEnd(scrollEl.scrollLeft + scrollEl.clientWidth >= scrollEl.scrollWidth - 1);
    }
  };

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (scrollEl) {
      checkScrollPosition();
      scrollEl.addEventListener("scroll", checkScrollPosition);
    }
    return () => {
      if (scrollEl) scrollEl.removeEventListener("scroll", checkScrollPosition);
    };
  }, []);

  return (
    <Box className="dashboard_container">
      <div className="tabs">
        <Tabs
          textColor="inherit"
          sx={{
            "& .MuiTabs-indicator": { backgroundColor: "#000" },
            "& .MuiTab-root": { color: "#000", textTransform: "none", fontSize: "18px", fontWeight: 500 },
            "& .Mui-selected": { color: "#000", fontWeight: 600 },
            borderBottom: "1px solid #e0e0e0",
          }}
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
        >
          {tabs.map((tab, index) => (
            <Tab key={index} label={tab} />
          ))}
        </Tabs>
      </div>

      <Box className="tab_content">
        <Box className="left-section">
          <div className="top-title">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              color="#4a4a4a"
              fill="none"
            >
              <path d="M7.99805 16H11.998M7.99805 11H15.998" stroke="#4a4a4a" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M7.5 3.5C5.9442 3.54667 5.01661 3.71984 4.37477 4.36227C3.49609 5.24177 3.49609 6.6573 3.49609 9.48836L3.49609 15.9944C3.49609 18.8255 3.49609 20.241 4.37477 21.1205C5.25345 22 6.66767 22 9.49609 22L14.4961 22C17.3245 22 18.7387 22 19.6174 21.1205C20.4961 20.241 20.4961 18.8255 20.4961 15.9944V9.48836C20.4961 6.6573 20.4961 5.24177 19.6174 4.36228C18.9756 3.71984 18.048 3.54667 16.4922 3.5" stroke="#4a4a4a" strokeWidth="1.5" />
              <path d="M7.49609 3.75C7.49609 2.7835 8.2796 2 9.24609 2H14.7461C15.7126 2 16.4961 2.7835 16.4961 3.75C16.4961 4.7165 15.7126 5.5 14.7461 5.5H9.24609C8.2796 5.5 7.49609 4.7165 7.49609 3.75Z" stroke="#4a4a4a" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <h4>
              {activeTab === 0
                ? `All Tasks (${countsDetails?.taskCounts?.task_count || 0})`
                : activeTab === 1
                ? `All Posts (${countsDetails?.postCounts?.post_count || 0})`
                : activeTab === 2
                ? `All Campaigns (${countsDetails?.campaignCounts?.campaign_count || 0})`
                : `All Collaborations (${countsDetails?.collaborationCounts?.collaboration_count || 0})`}
            </h4>
          </div>
          <div className="card_data">
            <ul className="legend-list">
              {pieData.map((entry, index) => (
                <li key={index} style={{ color: pieColors[index], display: "flex", justifyContent: "space-between", minWidth: "120px", margin: "14px 0" }}>
                  {entry.name}
                  <strong>{entry.value.toString().padStart(2, "0")}</strong>
                </li>
              ))}
            </ul>
            <PieChart width={300} height={300}>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={1}
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index]} />
                ))}
              </Pie>
            </PieChart>
          </div>
        </Box>
        {activeTab !== 4 && (
          <Box className="right-section">
            <div className="top-title">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                color="#4a4a4a"
                fill="none"
              >
                <path d="M7.99805 16H11.998M7.99805 11H15.998" stroke="#4a4a4a" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7.5 3.5C5.9442 3.54667 5.01661 3.71984 4.37477 4.36227C3.49609 5.24177 3.49609 6.6573 3.49609 9.48836L3.49609 15.9944C3.49609 18.8255 3.49609 20.241 4.37477 21.1205C5.25345 22 6.66767 22 9.49609 22L14.4961 22C17.3245 22 18.7387 22 19.6174 21.1205C20.4961 20.241 20.4961 18.8255 20.4961 15.9944V9.48836C20.4961 6.6573 20.4961 5.24177 19.6174 4.36228C18.9756 3.71984 18.048 3.54667 16.4922 3.5" stroke="#4a4a4a" strokeWidth="1.5" />
                <path d="M7.49609 3.75C7.49609 2.7835 8.2796 2 9.24609 2H14.7461C15.7126 2 16.4961 2.7835 16.4961 3.75C16.4961 4.7165 15.7126 5.5 14.7461 5.5H9.24609C8.2796 5.5 7.49609 4.7165 7.49609 3.75Z" stroke="#4a4a4a" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <h4>
                {activeTab === 0
                  ? "User Wise Task"
                  : activeTab === 1
                  ? "User creation wise posts"
                  : activeTab === 2
                  ? "User wise campaigns"
                  : "User wise Collaborations"}
              </h4>
            </div>
            <div className="scroll-wrapper">
              <div className="scroll-buttons">
                <button
                  onClick={() => scrollChart("left")}
                  className={atStart ? "disabled" : ""}
                  disabled={atStart}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    color="#9b9b9b"
                    fill="none"
                  >
                    <path
                      d="M15 6C15 6 9.00001 10.4189 9 12C8.99999 13.5812 15 18 15 18"
                      stroke="#9b9b9b"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => scrollChart("right")}
                  className={atEnd ? "disabled" : ""}
                  disabled={atEnd}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    color="#9b9b9b"
                    fill="none"
                  >
                    <path
                      d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18"
                      stroke="#9b9b9b"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="wrapper_BarChart" ref={scrollRef}>
                <ResponsiveContainer width={1000} height={height}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #E0E0E0",
                      }}
                      cursor={{
                        stroke: "#fff",
                        fill: "#ffffff00",
                        strokeWidth: 0,
                      }}
                    />
                    <Legend content={<CustomLegend />} />
                    {Object.keys(barData[0] || {})
                      .filter((key) => key !== "name")
                      .map((key, index) => (
                        <Bar
                          key={key}
                          dataKey={key}
                          fill={pieColors[index % pieColors.length]} // Use modulo to cycle through colors
                        >
                          <LabelList
                            dataKey={key}
                            style={{
                              fill: "#ffffff",
                              fontSize: 14,
                              fontWeight: "400",
                            }}
                          />
                        </Bar>
                      ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;