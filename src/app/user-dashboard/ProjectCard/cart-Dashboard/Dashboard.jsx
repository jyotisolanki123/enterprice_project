// dashboard/page.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, LabelList } from "recharts";
import "./Dashboard.scss";

const pieChartColors = {
    tasks: ["#00BCD4", "#FFC107", "#3F51B5", "#4CAF50", "#000"],
    collaborations: ["#00BCD4", "#FFC107", "#FF9800", "#4CAF50"],
    campaigns: ["#00BCD4", "#FFC107", "#FF9800", "#4CAF50"],
    social: ["#FF9800", "#3F51B5", "#4CAF50"],
};


const pieDataSets = {
    tasks: [
        { name: "To do", value: 3, color: "#00A5B9" },
        { name: "In Progress", value: 2, color: "#FFC107" },
        { name: "Under Review", value: 5, color: "#0D4FA7" },
        { name: "Completed", value: 5, color: "#008053" },
        { name: "On Hold", value: 5, color: "#000" }
    ],
    collaborations: [
        { name: "To do", value: 5, color: "#00A5B9" },
        { name: "In Progress", value: 5, color: "#FFC107" },
        { name: "On Hold", value: 5, color: "#0D4FA7" },
        { name: "Completed", value: 5, color: "#008053" },
        { name: "On Hold", value: 5, color: "#000" }

    ],
    campaigns: [
        { name: "To do", value: 5, color: "#00A5B9" },
        { name: "In Progress", value: 5, color: "#FFC107" },
        { name: "On Hold", value: 5, color: "#0D4FA7" },
        { name: "Completed", value: 5, color: "#008053" },
        { name: "On Hold", value: 5, color: "#000" }

    ],
    social: [
        { name: "Draft", value: 50, color: "#FFC107" },
        { name: "Scheduled", value: 100, color: "#0D4FA7" },
        { name: "Published", value: 60, color: "#008053" },
        { name: "On Hold", value: 5, color: "#000" }

    ]
};




// 
const Dashboard = ({ countsDetails }) => {
    
  const barDataSets = {
    tasks: countsDetails?.user_task_count?.map((user) => ({
      name: user.user_name,
      todo: user.todo_count,
      inprogress: user.in_progress_count,
      review: user.under_review_count,
      complete: user.completed_count,
    })),
    social: countsDetails?.user_post_count?.map((user) => ({
      name: user?.user_name,
      draft: user?.draft_count,
      scheduled: user?.schedule_count,
      published: user?.published_count,
    })),

    campaigns: countsDetails?.user_campaign_count?.map((user) => ({
        name: user.user_name,
      todo: user.todo_count,
      inprogress: user.in_progress_count,
      review: user.under_review_count,
      complete: user.completed_count,
    })),
   
     collaborations: countsDetails?.user_collaboration_count?.map((user) => ({
      name: user.user_name,
      todo: user.todo_count,
      inprogress: user.in_progress_count,
      review: user.under_review_count || 0,
      complete: user.completed_count,
    })),
  };

  const pieDataSets = {
    tasks: [
      {
        name: "To Do",
        value: countsDetails?.taskCounts?.task_todo_count,
        color: "#00A5B9",
      },
      {
        name: "In Progress",
        value: countsDetails?.taskCounts?.task_inprogress_count,
        color: "#FFC107",
      },
      {
        name: "Under Review",
        value: countsDetails?.taskCounts?.task_review_count,
        color: "#0D4FA7",
      },
      {
        name: "Completed",
        value: countsDetails?.taskCounts?.task_completed_count,
        color: "#008053",
      },
    ],
     social: [
      {
        name: "Draft",
        value: countsDetails?.postCounts?.post_draft_count,
        color: "#FFC107",
      },
      {
        name: "Scheduled",
        value: countsDetails?.postCounts?.post_published_count,
        color: "#0D4FA7",
      },
      {
        name: "Published",
        value: countsDetails?.postCounts?.post_scheduled_count,
        color: "#008053",
      },
    ],
    campaigns: [
      {
        name: "To Do",
        value: countsDetails?.campaignCounts?.campaign_todo_count,
        color: "#00A5B9",
      },
      {
        name: "In Progress",
        value: countsDetails?.campaignCounts?.campaign_inprogress_count,
        color: "#FFC107",
      },
      {
        name: "On Hold",
        value: countsDetails?.campaignCounts?.campaign_review_count,
        color: "#0D4FA7",
      },
      {
        name: "Completed",
        value: countsDetails?.campaignCounts?.campaign_completed_count,
        color: "#008053",
      },
    ],
    collaborations: [
      {
        name: "Available",
        value: countsDetails?.collaborationCounts?.available_count,
        color: "#00A5B9",
      },
      {
        name: "Unavailable",
        value: countsDetails?.collaborationCount?.unavailable_count,
        color: "#FFC107",
      },
    ],
   
  };
    const [activeTab, setActiveTab] = useState(0);

    const tabs = ["Tasks", "Social Media Management", "Campaigns", "Collaborations"];

    const pieData = [pieDataSets.tasks, pieDataSets.social, pieDataSets.campaigns, pieDataSets.collaborations];
    const pieColors = [pieChartColors.tasks, pieChartColors.social, pieChartColors.campaigns, pieChartColors.collaborations];

    const [height, setHeight] = useState(300);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 1300) {
                setHeight(400);
            } else {
                setHeight(300);
            }
        };

        handleResize(); // Initial check
        window.addEventListener("resize", handleResize); // Listen resize

        return () => window.removeEventListener("resize", handleResize); // Cleanup
    }, []);

    const scrollRef = useRef(null);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    const scrollChart = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = 200;
            const newScroll =
                direction === "left"
                    ? scrollRef.current.scrollLeft - scrollAmount
                    : scrollRef.current.scrollLeft + scrollAmount;

            scrollRef.current.scrollTo({
                left: newScroll,
                behavior: "smooth",
            });
        }
    };

    const checkScrollPosition = () => {
        const scrollEl = scrollRef.current;
        if (scrollEl) {
            setAtStart(scrollEl.scrollLeft <= 0);
            setAtEnd(
                scrollEl.scrollLeft + scrollEl.clientWidth >= scrollEl.scrollWidth - 1
            );
        }
    };


    useEffect(() => {
        const scrollEl = scrollRef.current;
        if (scrollEl) {
            checkScrollPosition(); // Initial check
            scrollEl.addEventListener("scroll", checkScrollPosition);
        }
        return () => {
            if (scrollEl) {
                scrollEl.removeEventListener("scroll", checkScrollPosition);
            }
        };
    }, []);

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
                    <p style={{ margin: 0, fontWeight: "600", fontSize: "16px", color: "#000" }}>
                        {payload[0].value} Task
                    </p>
                </div>
            );
        }

        return null;
    };

    return (
        <Box className="dashboard-container" >
            <div className="tabs">
                <Tabs
                    textColor="inherit"
                    sx={{
                        '& .MuiTabs-indicator': {
                            backgroundColor: '#000', // indicator black
                        },
                        '& .MuiTab-root': {
                            color: '#000', // unselected text color
                        },
                        '& .Mui-selected': {
                            color: '#000', // selected tab text color
                        },
                        borderBottom: 1, borderColor: 'divider',

                    }}

                    value={activeTab}
                    onChange={(e, newValue) => setActiveTab(newValue)}>
                    {tabs.map((tab, index) => (
                        <Tab key={index} label={tab} />
                    ))}
                </Tabs>
            </div>

            <Box className="tab-content">
                <Box className="left-section">
                    <div className="top-title">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" color="#4a4a4a" fill="none">
                            <path d="M7.99805 16H11.998M7.99805 11H15.998" stroke="#4a4a4a" strokeWidth="1.5" strokeLinecap="round"></path>
                            <path d="M7.5 3.5C5.9442 3.54667 5.01661 3.71984 4.37477 4.36227C3.49609 5.24177 3.49609 6.6573 3.49609 9.48836L3.49609 15.9944C3.49609 18.8255 3.49609 20.241 4.37477 21.1205C5.25345 22 6.66767 22 9.49609 22L14.4961 22C17.3245 22 18.7387 22 19.6174 21.1205C20.4961 20.241 20.4961 18.8255 20.4961 15.9944V9.48836C20.4961 6.6573 20.4961 5.24177 19.6174 4.36228C18.9756 3.71984 18.048 3.54667 16.4922 3.5" stroke="#4a4a4a" strokeWidth="1.5"></path>
                            <path d="M7.49609 3.75C7.49609 2.7835 8.2796 2 9.24609 2H14.7461C15.7126 2 16.4961 2.7835 16.4961 3.75C16.4961 4.7165 15.7126 5.5 14.7461 5.5H9.24609C8.2796 5.5 7.49609 4.7165 7.49609 3.75Z" stroke="#4a4a4a" strokeWidth="1.5" strokeLinejoin="round"></path>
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
                            {pieData[activeTab].map((entry, index) => (
                                <li key={index} style={{ color: pieColors[activeTab][index] }}>
                                    {entry.name} <strong>{entry?.value?.toString().padStart(2, '0')}</strong>
                                </li>
                            ))}
                        </ul>
                        <PieChart width={300} height={300}>
                            <Pie
                                data={pieData[activeTab]}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={120}
                                paddingAngle={1}
                                dataKey="value"
                            >
                                {pieData[activeTab].map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={pieColors[activeTab][index]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </div>
                </Box>

                <Box className="right-section">
                    <div className="top-title">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" color="#4a4a4a" fill="none">
                            <path d="M7.99805 16H11.998M7.99805 11H15.998" stroke="#4a4a4a" strokeWidth="1.5" strokeLinecap="round"></path>
                            <path d="M7.5 3.5C5.9442 3.54667 5.01661 3.71984 4.37477 4.36227C3.49609 5.24177 3.49609 6.6573 3.49609 9.48836L3.49609 15.9944C3.49609 18.8255 3.49609 20.241 4.37477 21.1205C5.25345 22 6.66767 22 9.49609 22L14.4961 22C17.3245 22 18.7387 22 19.6174 21.1205C20.4961 20.241 20.4961 18.8255 20.4961 15.9944V9.48836C20.4961 6.6573 20.4961 5.24177 19.6174 4.36228C18.9756 3.71984 18.048 3.54667 16.4922 3.5" stroke="#4a4a4a" strokeWidth="1.5"></path>
                            <path d="M7.49609 3.75C7.49609 2.7835 8.2796 2 9.24609 2H14.7461C15.7126 2 16.4961 2.7835 16.4961 3.75C16.4961 4.7165 15.7126 5.5 14.7461 5.5H9.24609C8.2796 5.5 7.49609 4.7165 7.49609 3.75Z" stroke="#4a4a4a" strokeWidth="1.5" strokeLinejoin="round"></path>
                        </svg>
                        <h4>{
                            activeTab === 0 ? `My Tasks (${countsDetails?.taskCounts?.task_count || 0})` :
                                activeTab === 1 ?`My Tasks (${countsDetails?.taskCounts?.task_count || 0})`:
                                    activeTab === 2 ? `My Tasks (${countsDetails?.taskCounts?.task_count || 0})` :
                                        `My Tasks (${countsDetails?.taskCounts?.task_count || 0})`
                        }</h4>
                    </div>
                    <div className="scroll-wrapper">
                        <div className="scroll-buttons">
                            <button
                                onClick={() => scrollChart("left")}
                                className={atStart ? "disabled" : ""}
                                disabled={atStart}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="#9b9b9b" fill="none">
                                    <path d="M15 6C15 6 9.00001 10.4189 9 12C8.99999 13.5812 15 18 15 18" stroke="#9b9b9b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                </svg>
                            </button>
                            <button
                                onClick={() => scrollChart("right")}
                                className={atEnd ? "disabled" : ""}
                                disabled={atEnd}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="#9b9b9b" fill="none">
                                    <path d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18" stroke="#9b9b9b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                </svg>
                            </button>
                        </div>

                        <div className="wrapper_BarChart" ref={scrollRef}>
                            <ResponsiveContainer width={1000} height={height}>
                                <BarChart
                                    data={pieData[activeTab]}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip
                                        content={<CustomTooltip />}
                                        cursor={{
                                            stroke: "#fff",
                                            fill: "#ffffff00",
                                            strokeWidth: 0,
                                        }}
                                    />
                                    {/* <Legend content={<CustomLegend />} /> */}

                                    <Bar dataKey="value" fill="#8884d8" radius={[10, 10, 5, 5]}>
                                        {pieData[activeTab].map((entry, index) => (
                                            <Cell key={`bar-cell-${index}`} fill={pieColors[activeTab][index]} />
                                        ))}
                                        <LabelList dataKey="value" position="top" />
                                    </Bar>

                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="legend-list-right"
                            style={{ display: 'flex', gap: "20px", }}>
                            {pieData[activeTab].map((entry, index) => (
                                <div key={index}
                                    style={{ color: pieColors[activeTab][index], display: 'flex', gap: "5px" }}>
                                    <div style={{ back: pieColors[activeTab][index] }}>⬤</div>
                                    {entry.name}
                                </div>
                            ))}
                        </div>
                    </div>
                </Box>
            </Box>
        </Box>
    );
};

export default Dashboard;
