// "use client";

// import { useEffect, useState } from "react";
// import "./datepicker.css";
// import { OtherIcons } from "@/assests/icons";

// const CustomDatePicker = ({selectedDate, label = "Select Date", onChange }) => {
//     const [date, setDate] = useState("");
//     useEffect(() => {
//         setDate(selectedDate); // Update state when selectedDate changes
//     }, [selectedDate]);

//     const handleDateChange = (e) => {
//         setDate(e.target.value);
//         if (onChange) onChange(e.target.value);
//     };

//     return (
//         <div className="date-picker w-[310px] sm:w-[350px] md:w-[400px] ">
//             <input
//                 type="date"
//                 value={date || ""}
//                 onChange={handleDateChange}
//                 className="date-input w-[310px] sm:w-[350px] md:w-[400px] text-m "
//             />
//             <span className={`date-label text-gray-400 ${date ? "hidden" : ""}`}>
//                 {label}
//             </span>
//             <span className="icon">{OtherIcons.calender_svg}</span>
//         </div>
//     );
// };

// export default CustomDatePicker;




"use client";

import React, { useRef, useState } from "react";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Popper from "@mui/material/Popper";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import dayjs from "dayjs";

const CustomDatePicker = React.forwardRef(({ selectedDate, onChange }, ref) => {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef(null);

    const handleDateChange = (newDate) => {
        if (newDate?.isValid()) {
            onChange?.(newDate.toDate());
            setOpen(false);
        }
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box>
                {/* Clickable text display */}
                <Typography
                    ref={(el) => {
                        anchorRef.current = el;
                        if (ref) {
                            if (typeof ref === "function") ref(el);
                            else ref.current = el;
                        }
                    }}
                    onClick={() => setOpen(true)}
                    sx={{
                        display: "inline-block",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "14px",
                        userSelect: "none",
                        minWidth: "160px",
                        padding: "4px 30px",
                        marginTop: "4px",
                       
                        opacity: selectedDate ? 1 : 0.5,
                    }}
                >
                    {selectedDate ? dayjs(selectedDate).format("DD MMM, YYYY") : "Empty"}
                </Typography>

                {/* Calendar Popup */}
                <Popper
                    open={open}
                    anchorEl={anchorRef.current}
                    placement="bottom-start"
                    style={{ zIndex: 9999 }}
                >
                    <ClickAwayListener onClickAway={() => setOpen(false)}>
                        <Paper elevation={3}>
                            <DateCalendar
                                value={selectedDate ? dayjs(selectedDate) : null}
                                onChange={handleDateChange}
                            />
                        </Paper>
                    </ClickAwayListener>
                </Popper>
            </Box>
        </LocalizationProvider>
    );
});

export default CustomDatePicker;
