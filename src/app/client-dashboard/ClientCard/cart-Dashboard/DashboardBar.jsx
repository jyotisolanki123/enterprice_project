"use client";

import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import {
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

const barChartColors = ["#00A5B9", "#FFC107", "#0D4FA7", "#008053"];

const CustomLegend = ({ payload }) => {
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

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          backgroundColor: "#fff",
          border: "1px solid #E0E0E0",
          padding: "8px 12px",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>{label}</p>
        {payload.map((entry, index) => (
          <p
            key={index}
            style={{
              margin: 0,
              fontWeight: "600",
              fontSize: "16px",
              color: entry.color,
            }}
          >
            {entry.name}: {entry.value} Task{entry.value !== 1 ? "s" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const DashboardBar = ({ countsDetails }) => {
  const [activeTab] = useState(0);
  const [height, setHeight] = useState(300);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [dataError, setDataError] = useState(null);

  // Enhanced debugging for countsDetails
  useEffect(() => {
    console.log("DashboardBar - countsDetails:", countsDetails);
    console.log("DashboardBar - taskCounts:", countsDetails?.taskCounts);
    console.log("DashboardBar - taskCounts details:", {
      task_todo_count: countsDetails?.taskCounts?.task_todo_count,
      task_inprogress_count: countsDetails?.taskCounts?.task_inprogress_count,
      task_review_count: countsDetails?.taskCounts?.task_review_count,
      task_completed_count: countsDetails?.taskCounts?.task_completed_count,
    });

    if (!countsDetails) {
      console.log("DashboardBar - Error: countsDetails is undefined or null");
      setDataError("No data provided to DashboardBar");
      setIsDataLoaded(false);
      return;
    }

    if (!countsDetails.taskCounts) {
      console.log("DashboardBar - Error: taskCounts is undefined or null");
      setDataError("Task counts data is missing");
      setIsDataLoaded(false);
      return;
    }

    const hasValidData = [
      "task_todo_count",
      "task_inprogress_count",
      "task_review_count",
      "task_completed_count",
    ].some((key) => Number(countsDetails.taskCounts[key]) > 0);

    if (hasValidData) {
      console.log("DashboardBar - Valid data detected");
      setIsDataLoaded(true);
      setDataError(null);
    } else {
      console.log("DashboardBar - Warning: All task counts are 0 or invalid");
      setDataError("No valid task counts found");
      setIsDataLoaded(false);
    }
  }, [countsDetails]);

  // Define bar data with explicit checks
  const pieDataSets = {
    tasks: [
      {
        name: "To Do",
        value: Number(countsDetails?.taskCounts?.task_todo_count) || 0,
        color: "#00A5B9",
      },
      {
        name: "In Progress",
        value: Number(countsDetails?.taskCounts?.task_inprogress_count) || 0,
        color: "#FFC107",
      },
      {
        name: "Under Review",
        value: Number(countsDetails?.taskCounts?.task_review_count) || 0,
        color: "#0D4FA7",
      },
      {
        name: "Completed",
        value: Number(countsDetails?.taskCounts?.task_completed_count) || 0,
        color: "#008053",
      },
    ],
  };

  // Aggregate all tasks into a single bar
  const barData = [
    {
      name: "All Tasks",
      todo: pieDataSets.tasks.find((task) => task.name === "To Do")?.value || 0,
      inprogress: pieDataSets.tasks.find((task) => task.name === "In Progress")?.value || 0,
      review: pieDataSets.tasks.find((task) => task.name === "Under Review")?.value || 0,
      complete: pieDataSets.tasks.find((task) => task.name === "Completed")?.value || 0,
    },
  ];

  // Log barData to verify values
  useEffect(() => {
    console.log("DashboardBar - barData:", barData);
  }, [barData]);

  const barKeys = [
    { key: "todo", name: "To Do", color: barChartColors[0] },
    { key: "inprogress", name: "In Progress", color: barChartColors[1] },
    { key: "review", name: "Under Review", color: barChartColors[2] },
    { key: "complete", name: "Completed", color: barChartColors[3] },
  ];

  useEffect(() => {
    const handleResize = () => {
      setHeight(window.innerWidth <= 1300 ? 400 : 300);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Render error message if data is invalid
  // if (dataError) {
  //   return (
  //     <Box className="dashboard_container">
  //       <Box className="tab_content">
  //         <Box className="right-section">
  //           <div className="top-titles">
  //             <h4>Projects Overview</h4>
  //           </div>
  //           <Typography color="error">{dataError}</Typography>
  //         </Box>
  //       </Box>
  //     </Box>
  //   );
  // }

  // Render loading message if data is not yet available
  if (!isDataLoaded) {
    return (
      <Box className="dashboard_container">
        <Box className="tab_content">
          <Box className="right-section">
            <div className="top-titles">
              <h4>Projects Overview</h4>
            </div>
            <Typography>Loading task data...</Typography>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box className="dashboard_container">
      <Box className="tab_content">
        <Box className="right-section">
          <div className="top-titles">
            <h4>Projects Overview</h4>
          </div>
          <div className="scroll-wrapper">
            <div className="wrapper_BarChart">
              <ResponsiveContainer width="100%" height={height}>
                <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend content={<CustomLegend />} />
                  {barKeys.map(({ key, name, color }) => (
                    <Bar
                      key={key}
                      dataKey={key}
                      name={name}
                      fill={color}
                    >
                      <LabelList
                        dataKey={key}
                        position="top"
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
      </Box>
    </Box>
  );
};

export default DashboardBar;