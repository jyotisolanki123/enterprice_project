import { useEffect, useState } from "react";
import { OutsideClick } from "../OutsideClick/OutsideClick";
import { ChevronDown, ChevronUp } from "lucide-react"; // Import arrow icons
import useUserData from "../Helper/useUserData";

const DropdownStatus01 = ({
  options = [],
  selectedValue = "",
  onSelect,
  label = "Select",
  icon = null,
  className = "",
  setDataLoading
}) => {
  const dropdownOutsideClick = OutsideClick();
  const userData = useUserData();
  const [selected, setSelected] = useState(selectedValue);

  const handleOptionSelect = (value) => {
    const newValue = value === "All" ? "" : value;
    if (setDataLoading) setDataLoading(false);
    onSelect(newValue);
    setSelected(newValue);
    dropdownOutsideClick.handleToggle();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "To Do":
        return "#6C757D";
      case "In Progress":
        return "#CA9700";
      case "Completed":
        return "#008053";
      case "Under Review":
        return "#0D4FA7";
      case "High":
        return "#0D4FA7";
      case "Medium":
        return "#2c94ae";
      case "Low":
        return "red";
      default:
        return "gray";
    }
  };

  useEffect(() => {
    setSelected(selectedValue);
  }, [selectedValue]);

  return (
    <div
      className={`relative   ${className}`}
      ref={dropdownOutsideClick?.ref}
    >
      <div
        className={`h-[30px] w-fit flex items-center justify-between gap-2 border rounded-lg px-3 cursor-pointer transition-all duration-200 
          ${selected
            ? ` border border-[${getStatusColor(selected)}] text-[${getStatusColor(
              selected
            )}]  hover:border-purple-500 hover:ring-2 hover:ring-purple-200 `
            : "border-[#D8D8D8] text-gray-700 hover:border-purple-500 hover:ring-2 hover:ring-purple-200"
          }`}
        onClick={
          userData?.is_client === 0
            ? dropdownOutsideClick?.handleToggle
            : undefined
        }
        ref={dropdownOutsideClick?.buttonRef}
        style={{ color: getStatusColor(selected) }}
      >
        {icon}
        <span className={`${!selected ? "text-gray-400 text-[12px]" : "text-[13px]"}`}>
          {selected || label}
        </span>
        {userData?.is_client == 0 && (
          <button type="button" onClick={dropdownOutsideClick?.handleToggle} ref={dropdownOutsideClick?.buttonRef}>
            {dropdownOutsideClick?.isOpen ? (
              <ChevronUp
                size={16}
                style={{ color: getStatusColor(selected) }}
              />
            ) : (
              <ChevronDown
                size={16}
                style={{ color: getStatusColor(selected) }}
              />
            )}
          </button>
        )}
      </div>

      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-300 rounded-lg min-w-[110px] w-[150px] z-50">
          <ul>
            {options.map((option, index) => (
              <li
                key={index}
                className={`font-[400] text-[12px] leading-[16.8px] rounded flex items-center justify-start pl-2 cursor-pointer transition-all duration-200 h-[30px] hover:shadow-md`}
                style={{
                  color: getStatusColor(option),
                  backgroundColor: selected === option ? "#f0f0f0" : "white"
                }}
                onClick={() => handleOptionSelect(option)}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};


export default DropdownStatus01;

export const DropdownStatus001 = ({
  options = [],
  selectedValue = "",
  onSelect,
  label = "Select",
  icon = null,
  className = "",
  setDataLoading
}) => {
  const dropdownOutsideClick = OutsideClick();
  const userData = useUserData();
  const [selected, setSelected] = useState(selectedValue);

   const handleOptionSelect = (value) => {
    const newValue = value === "All" ? "" : value;
    if (setDataLoading) setDataLoading(false);
    onSelect(newValue);
    setSelected(newValue);
    dropdownOutsideClick.handleToggle();
  };

  // Dynamically set color based on selected status
  const getStatusColor = (status) => {
    switch (status) {
      case "Draft":
        return "#6C757D"; // Gray

      case "Scheduled":
        return "#008053"; // Green
      case "Published":
        return "#0D4FA7"; // Blue
      default:
        return "gray"; // Default color
    }
  };

  // Sync state when selectedValue changes
  useEffect(() => {
    setSelected(selectedValue);
  }, [selectedValue]);
  return (
    <div
      className={`relative ${className}`}
      ref={dropdownOutsideClick?.ref}
    >
      <div
        className={`h-[34px] w-full flex items-center justify-between gap-2  rounded-lg px-3 cursor-pointer transition-all duration-200
          ${selected
            ? `border-[${getStatusColor(selected)}] text-[${getStatusColor(
              selected
            )}]  border border-[#D8D8D8] hover:border-purple-500 hover:ring-2 hover:ring-purple-200 `
            : "border-[#D8D8D8] text-gray-700 hover:border-purple-500 hover:ring-2 hover:ring-purple-200"
          }`}
        onClick={
          userData?.is_client === 0
            ? dropdownOutsideClick?.handleToggle
            : undefined
        }
        ref={dropdownOutsideClick?.buttonRef}
      >
        {icon}
        <span className={`${!selected ? "text-gray-400" : ""}`}>
          {selected || label}
        </span>

        {/* Up & Down arrow toggle button with dynamic color */}
        {userData?.is_client == 0 && (
          <button type="button" onClick={dropdownOutsideClick?.handleToggle}>
            {dropdownOutsideClick?.isOpen ? (
              <ChevronUp
                size={16}
                className={`text-[${getStatusColor(selected)}] `}
              />
            ) : (
              <ChevronDown
                size={16}
                className={`text-[${getStatusColor(selected)}]`}
              />
            )}
          </button>
        )}
      </div>

      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-300 rounded-lg min-w-[110px] w-[150px] z-50">
          <ul>
            {options.map((option, index) => (
              <li
                key={index}
                className={`font-[400] text-[14px] leading-[16.8px] rounded flex items-center justify-start pl-2 cursor-pointer transition-all duration-200
                  ${`text-[${getStatusColor(option)}] h-[35px] hover:shadow-md`}
                  ${selected === option ? "bg-opacity-50" : ""}`}
                onClick={() => handleOptionSelect(option)}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const DropdownStatus0001 = ({
  options = [],
  selectedValue = "",
  onSelect,
  label = "Select",
  icon = null,
  className = "",
}) => {
  const dropdownOutsideClick = OutsideClick();
  const userData = useUserData();
  const [selected, setSelected] = useState(selectedValue);

  const handleOptionSelect = (value) => {
    setSelected(value);
    if (onSelect) onSelect(value); // Ensure onSelect callback is executed
    dropdownOutsideClick.handleToggle();
  };

  // Dynamically set color based on selected status
  const getStatusColor = (status) => {
    switch (status) {
      case "Under Review":
        return "#6C757D"; // Gray

      case "Approved":
        return "#008053"; // Green
      case "Rejected":
        return "#FF0000"; // Blue
      default:
        return "gray"; // Default color
    }
  };

  // Sync state when selectedValue changes
  useEffect(() => {
    setSelected(selectedValue);
  }, [selectedValue]);
  return (
    <div
      className={`relative mb-2 ${className}`}
      ref={dropdownOutsideClick?.ref}
    >
      <div
        className={`h-[34px] w-full flex items-center justify-between gap-2 border rounded-lg px-3 cursor-pointer transition-all duration-200
          ${selected
            ? `border-[${getStatusColor(selected)}] text-[${getStatusColor(
              selected
            )}]  border border-[#D8D8D8] hover:border-purple-500 hover:ring-2 hover:ring-purple-200 `
            : "border-[#D8D8D8] text-gray-700 hover:border-purple-500 hover:ring-2 hover:ring-purple-200"
          }`}
        onClick={
          userData?.is_client === 0
            ? dropdownOutsideClick?.handleToggle
            : undefined
        }
        ref={dropdownOutsideClick?.buttonRef}
      >
        {icon}
        <span className={`${!selected ? "text-gray-400" : ""}`}>
          {selected || selectedValue}
        </span>

        {/* Up & Down arrow toggle button with dynamic color */}
        {userData?.is_client == 0 && (
          <button type="button" onClick={dropdownOutsideClick?.handleToggle}>
            {dropdownOutsideClick?.isOpen ? (
              <ChevronUp
                size={16}
                className={`text-[${getStatusColor(selected)}] `}
              />
            ) : (
              <ChevronDown
                size={16}
                className={`text-[${getStatusColor(selected)}]`}
              />
            )}
          </button>
        )}
      </div>

      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-300 rounded-lg min-w-[110px] w-[150px] z-50">
          <ul>
            {options.map((option, index) => (
              <li
                key={index}
                className={`font-[400] text-[14px] leading-[16.8px] rounded flex items-center justify-start pl-2 cursor-pointer transition-all duration-200
                  ${`text-[${getStatusColor(option)}] h-[35px] hover:shadow-md`}
                  ${selected === option ? "bg-opacity-50" : ""}`}
                onClick={() => handleOptionSelect(option)}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const DropdownStatus00001 = ({
  options = [],
  selectedValue = "",
  onSelect,
  label = "Select",
  icon = null,
  className = "",
}) => {
  const dropdownOutsideClick = OutsideClick();
  const userData = useUserData();
  const [selected, setSelected] = useState(selectedValue);

  const handleOptionSelect = (value) => {
    setSelected(value);
    if (onSelect) onSelect(value); // Ensure onSelect callback is executed
    dropdownOutsideClick.handleToggle();
  };

  // Dynamically set color based on selected status
  const getStatusColor = (status) => {
    switch (status) {
      case "0":
        return "#6C757D"; // Gray
      case "1":
        return "#CA9700"; // Yellow
      case "3":
        return "#008053"; // Green
      case "2":
        return "#0D4FA7"; // Blue
      default:
        return "gray"; // Default color
    }
  };

  // Sync state when selectedValue changes
  useEffect(() => {
    setSelected(selectedValue);
  }, [selectedValue]);
  return (
    <div
      className={`relative mb-2 ${className}`}
      ref={dropdownOutsideClick?.ref}
    >
      <div
        className={`h-[34px] w-full flex items-center justify-between gap-2 border rounded-lg px-3 cursor-pointer transition-all duration-200
          ${selected
            ? `border-[${getStatusColor(selected)}] text-[${getStatusColor(
              selected
            )}]  border border-[#D8D8D8] hover:border-purple-500 hover:ring-2 hover:ring-purple-200 `
            : "border-[#D8D8D8] text-gray-700 hover:border-purple-500 hover:ring-2 hover:ring-purple-200"
          }`}
        onClick={
          userData?.is_client === 0
            ? dropdownOutsideClick?.handleToggle
            : undefined
        }
        ref={dropdownOutsideClick?.buttonRef}
      >
        {icon}
        <span className={`${!selected ? "text-gray-400" : ""}`}>
          {selected || selectedValue}
        </span>

        {/* Up & Down arrow toggle button with dynamic color */}
        {userData?.is_client == 0 && (
          <button type="button" onClick={dropdownOutsideClick?.handleToggle}>
            {dropdownOutsideClick?.isOpen ? (
              <ChevronUp
                size={16}
                className={`text-[${getStatusColor(selected)}] `}
              />
            ) : (
              <ChevronDown
                size={16}
                className={`text-[${getStatusColor(selected)}]`}
              />
            )}
          </button>
        )}
      </div>

      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-300 rounded-lg min-w-[110px] w-[150px] z-50">
          <ul>
            {options.map((option, index) => (
              <li
                key={index}
                className={`font-[400] text-[14px] leading-[16.8px] rounded flex items-center justify-start pl-2 cursor-pointer transition-all duration-200
                  ${`text-[${getStatusColor(option)}] h-[35px] hover:shadow-md`}
                  ${selected === option ? "bg-opacity-50" : ""}`}
                onClick={() => handleOptionSelect(option)}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const DropdownPaymentStatus = ({
  options = [],
  selectedValue = "",
  onSelect,
  label = "Select",
  icon = null,
  className = "",
}) => {
  const dropdownOutsideClick = OutsideClick();
  const userData = useUserData();
  const [selected, setSelected] = useState(selectedValue);

  const handleOptionSelect = (value) => {
    setSelected(value);
    if (onSelect) onSelect(value); // Ensure onSelect callback is executed
    dropdownOutsideClick.handleToggle();
  };

  // Dynamically set color based on selected status
  const getStatusColor = (status) => {
    switch (status) {
      case "Unpaid":
        return "#CA9700"; // Gray

      case "Paid":
        return "#008053"; // Green

      default:
        return "gray"; // Default color
    }
  };

  // Sync state when selectedValue changes
  useEffect(() => {
    setSelected(selectedValue);
  }, [selectedValue]);
  return (
    <div
      className={`relative mb-2 ${className}`}
      ref={dropdownOutsideClick?.ref}
    >
      <div
        className={`h-[34px] w-full flex items-center justify-between gap-2 border rounded-lg px-3 cursor-pointer transition-all duration-200
          ${selected
            ? `border-[${getStatusColor(selected)}] text-[${getStatusColor(
              selected
            )}]  border border-[#D8D8D8] hover:border-purple-500 hover:ring-2 hover:ring-purple-200 `
            : "border-[#D8D8D8] text-gray-700 hover:border-purple-500 hover:ring-2 hover:ring-purple-200"
          }`}
        onClick={
          userData?.is_client === 0
            ? dropdownOutsideClick?.handleToggle
            : undefined
        }
        ref={dropdownOutsideClick?.buttonRef}
      >
        {icon}
        <span className={`${!selected ? "text-gray-400" : ""}`}>
          {selected || selectedValue}
        </span>

        {/* Up & Down arrow toggle button with dynamic color */}
        {userData?.is_client == 0 && (
          <button type="button" onClick={dropdownOutsideClick?.handleToggle}>
            {dropdownOutsideClick?.isOpen ? (
              <ChevronUp
                size={16}
                className={`text-[${getStatusColor(selected)}] `}
              />
            ) : (
              <ChevronDown
                size={16}
                className={`text-[${getStatusColor(selected)}]`}
              />
            )}
          </button>
        )}
      </div>

      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-300 rounded-lg min-w-[110px] w-[150px] z-50">
          <ul>
            {options.map((option, index) => (
              <li
                key={index}
                className={`font-[400] text-[14px] leading-[16.8px] rounded flex items-center justify-start pl-2 cursor-pointer transition-all duration-200
                  ${`text-[${getStatusColor(option)}] h-[35px] hover:shadow-md`}
                  ${selected === option ? "bg-opacity-50" : ""}`}
                onClick={() => handleOptionSelect(option)}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};