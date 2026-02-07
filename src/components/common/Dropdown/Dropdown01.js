"use client";
import React, { useEffect, useRef, useState } from "react";
import { OutsideClick } from "../OutsideClick/OutsideClick";
import { ChevronUp, ChevronDown } from "lucide-react";
import { OtherIcons } from "@/assests/icons";
import { statusOptions } from "../Helper/Helper";
import { Tooltip } from "@mui/material";
import { useDispatch } from "react-redux";
import useMasterData from "../Helper/usemasterData";
import { addMaster, fetchMaster } from "@/app/store/masterSlice";

export const AddProperty = ({
  options,
  selectedValue,
  onSelect,
  label,
  icon,
  disabled,
}) => {
  // console.log('✅❌❌✅ ⚠️', options)
  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState(selectedValue || "");

  const handleOptionSelect = (value) => {
    onSelect(value);
    setSelected(value);
    dropdownOutsideClick.handleToggle();
  };

  return (
    <div className="relative" ref={dropdownOutsideClick?.ref}>
      <div
        className={`h-[44px] flex items-center gap-2 border border-[#D8D8D8] rounded-lg px-3 py-2 ${
          disabled
            ? "cursor-not-allowed opacity-50"
            : "hover:border-purple-500 hover:ring-2 hover:ring-purple-200 cursor-pointer"
        }`}
        onClick={dropdownOutsideClick?.handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        {icon}
        {options.find((opt) => opt.name === selected)?.icon || icon}
        <span className="text-gray-700 flex gap-2 items-center">
          {selected || label}
          {!dropdownOutsideClick?.isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
            >
              <path
                d="M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"
                stroke="#4a4a4a"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
            >
              <path
                d="M18 15C18 15 13.5811 9 12 9C10.4188 9 6 15 6 15"
                stroke="#4a4a4a"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      </div>

      {dropdownOutsideClick?.isOpen && !disabled && (
        <div className="absolute h-[220px] overflow-x-auto top-[100%] mt-2 bg-white shadow-lg border border-[#D8D8D8] rounded-lg w-[220px] z-50">
          <ul>
            {options.map((option) => (
              <li
                key={option.name}
                className={`flex items-center gap-2 rounded-lg m-1 px-4 py-2 hover:bg-[#F3E7FF] cursor-pointer ${
                  selected === option.name ? "bg-[#F3E7FF]" : ""
                }`}
                onClick={() => handleOptionSelect(option.name)}
              >
                <span>{option.icon}</span>
                <span className="flex-1 text-left">{option.name}</span>

                <span className="w-5 h-5 flex items-center justify-center">
                  <span
                    className={`rounded-full text-sm ${
                      selected === option.name ? "text-[#000000]" : "invisible"
                    }`}
                  >
                    {/* ✓ */}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};


const Dropdown01 = ({ options = [], selectedValue, onSelect, label, icon }) => {
  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState(selectedValue || "");

  const handleOptionSelect = (option) => {
    const value = option.value !== undefined ? option.value : option; // Fallback to option if value is missing
    onSelect(value);
    setSelected(value);
    dropdownOutsideClick.handleToggle();
  };

  // Ensure options is an array and filter out invalid entries
  const validOptions = Array.isArray(options)
    ? options.filter((opt) => opt != null && (opt.value !== undefined || opt.label || typeof opt === "string"))
    : [];

  // Find the label for the selected value
  const selectedLabel = validOptions.find((opt) => opt.value === selected)?.label || label || "Select";

  return (
    <div className="relative w-fit" ref={dropdownOutsideClick?.ref}>
      <div
        className="h-[44px] w-fit flex items-center gap-2 border border-[#D8D8D8] hover:border-purple-500 hover:ring-2 hover:ring-purple-200 rounded-lg px-3 py-2 cursor-pointer"
        onClick={dropdownOutsideClick?.handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        {icon}
        <span className="text-[#2C2C2C] w-fit flex gap-2 items-center">
          {selectedLabel}
          {!dropdownOutsideClick?.isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              color="#000000"
              fill="none"
            >
              <path
                d="M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"
                stroke="#000000"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              color="#000000"
              fill="none"
            >
              <path
                d="M17.9998 15C17.9998 15 13.5809 9.00001 11.9998 9C10.4187 8.99999 5.99985 15 5.99985 15"
                stroke="#000000"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          )}
        </span>
      </div>

      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#D8D8D8] rounded-lg w-[200px] z-50">
          <ul>
            {validOptions.length > 0 ? (
              validOptions.map((option) => (
                <li
                  key={option.value || option} // Use value or option as key
                  className={`flex items-center rounded-lg m-1 justify-between px-4 py-2 hover:bg-[#F3E7FF] cursor-pointer text-left ${
                    selected === (option.value || option) ? "bg-[#F3E7FF]" : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  <span>{option.label || option}</span>
                  <span className="w-5 h-5 flex items-center justify-center">
                    <span
                      className={`rounded-full flex items-center justify-center text-sm ${
                        selected === (option.value || option) ? "text-[#000000]" : "invisible"
                      }`}
                    >
                      ✓
                    </span>
                  </span>
                </li>
              ))
            ) : (
              <li className="px-4 py-2 text-gray-500">No options available</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Dropdown01;


export const Dropdown001 = ({
  options,
  selectedValue,
  onSelect,
  label,
  icon,
  collabration,
}) => {
  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState(selectedValue || "");
  const [searchTerm, setSearchTerm] = useState("");

  // Update selected state when selectedValue changes
  useEffect(() => {
    if (selectedValue) {
      // Ensure selectedValue is an object from options
      const foundOption = options?.find((opt) => opt.label == selectedValue);
      setSelected(foundOption || null);
    }
  }, [selectedValue, options]);

  const handleOptionSelect = (value) => {
    setSelected(value); // Store full object
    onSelect(value?.label); // Pass only label
    dropdownOutsideClick.handleToggle(); // Close dropdown
  };

  const filteredOptions = options?.filter((option) =>
    option?.label?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="relative"
      ref={dropdownOutsideClick?.ref}
      style={{ marginLeft: collabration ? "-3px" : "-20px" }}
    >
      <div
        className="h-10 flex  items-center justify-between gap-2  rounded-lg px-3 py-2 cursor-pointer  sm:w-[150px] lg:w-[200px] ml-[38px]"
        onClick={dropdownOutsideClick?.handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className={`text-gray-400 ${selected ? "text-gray-700" : ""}`}>
            {selected?.label || label || ""}
          </span>
        </div>
        <div className="ml-auto cursor-pointer">
          {dropdownOutsideClick?.isOpen ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          )}
        </div>
      </div>

      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#0000004D] rounded-lg w-[310px] sm:w-[150px] md:w-[200px] z-50 ml-[40px]">
          {/* Search Input */}
          {/* <input
            type="text"
            className="w-full p-2 border-b border-gray-300 outline-none"
            placeholder="Search..."
            value={searchTerm ?? ""}
            onChange={(e) => setSearchTerm(e.target.value)}
          /> */}

          {/* Dropdown Options */}
          <ul className="max-h-60 overflow-y-auto">
            {filteredOptions?.length > 0 ? (
              filteredOptions?.map((option) => (
                <li
                  key={option.id}
                  className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${
                    selected?.id === option?.id ? "bg-gray-200" : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option?.label}
                </li>
              ))
            ) : (
              <li className="px-4 py-2 text-gray-500">No results found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export const Dropdown0001 = ({
  options,
  selectedValue,
  onSelect,
  label,
  icon,
}) => {
  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState(selectedValue); // Store selected option

  const handleOptionSelect = (value) => {
    setSelected(value);
    onSelect(value); // Pass selected value (1 for Yes, 0 for No)
    dropdownOutsideClick.handleToggle(); // Close dropdown after selection
  };

  useEffect(() => {
    setSelected(selectedValue); // Update state when selectedValue changes
  }, [selectedValue]);

  return (
    <div className="relative w-fit" ref={dropdownOutsideClick?.ref}>
      <div
        className="h-10 flex items-center justify-between gap-2 border border-[#0000004D] rounded-lg px-3 py-2 cursor-pointer w-fit"
        onClick={dropdownOutsideClick?.handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        <div className="flex items-center gap-2">
          {icon}
          <span
            className={`text-gray-400 ${
              selected !== null ? "text-gray-700" : ""
            }`}
          >
            {selected == 1 ? "Yes" : selected == 0 ? "No" : label}
          </span>
        </div>
        {/* Dynamic Arrow Icon */}
        <div
          className="ml-auto cursor-pointer"
          onClick={dropdownOutsideClick?.handleToggle}
        >
          {dropdownOutsideClick?.isOpen ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          )}
        </div>
      </div>

      {/* Dropdown Menu */}
      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#0000004D] rounded-lg w-[310px] sm:w-[350px]  md:w-[400px] z-50">
          <ul>
            {options.map((option) => (
              <li
                key={option.value}
                className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${
                  selected === option.value ? "bg-gray-200" : ""
                }`}
                onClick={() => handleOptionSelect(option.value)}
              >
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const Dropdown00001 = ({
  options,
  selectedValue,
  onSelect,
  label,
  icon,
}) => {
  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState(selectedValue);

  const handleOptionSelect = (value) => {
    onSelect(value);
    setSelected(value);
    dropdownOutsideClick.handleToggle();
  };

  return (
    <div className="relative" ref={dropdownOutsideClick?.ref}>
      <div
        className="h-[44px] flex items-center gap-2 border border-[#D8D8D8] hover:border-purple-500 hover:ring-2 hover:ring-purple-200 rounded-lg px-3 py-2 cursor-pointer"
        onClick={dropdownOutsideClick?.handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        {icon}
        <span className="text-gray-700">{label}</span>
      </div>

      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#D8D8D8] rounded-lg w-[160px] z-50">
          <ul>
            {options.map((option) => (
              <li
                key={option.value}
                className={`flex items-center gap-2 rounded-lg m-1 px-4 py-2 hover:bg-[#F3E7FF] cursor-pointer ${
                  selected === option.name ? "bg-[#F3E7FF]" : ""
                }`}
                onClick={() => handleOptionSelect(option.value)}
              >
                <span>{option.label}</span>
                <span className="w-5 h-5 flex items-center justify-center">
                  <span
                    className={`rounded-full flex items-center justify-center text-sm ${
                      selected === option ? " text-[#000000]" : "invisible"
                    }`}
                  >
                    ✓
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const DropdownStatus = ({ selectedValue, onSelect }) => {
  const dropdownOutsideClick = OutsideClick();

  const [selected, setSelected] = useState(
    statusOptions.find((option) => option.value === selectedValue) || null
  );

  const handleOptionSelect = (option) => {
    setSelected(option);
    onSelect(option.value);
    dropdownOutsideClick.handleToggle();
  };

  return (
    <div className="relative" ref={dropdownOutsideClick?.ref}>
      {/* Dropdown Button */}
      <Tooltip
        title={selected ? selected.label : "Status"}
        arrow
        disableInteractive
      >
        <div
          className={`h-[44px] flex items-center gap-2  border border-[#D8D8D8] hover:border-purple-500 hover:ring-2 hover:ring-purple-200  rounded-lg px-3 py-2 cursor-pointer w-[120px]`}
          onClick={dropdownOutsideClick?.handleToggle}
          ref={dropdownOutsideClick?.buttonRef}
        >
          {OtherIcons.user_svg}
          <span
            className={`text-gray-700 flex items-center gap-2 ${
              !selected ? "text-gray-400" : ""
            }`}
          >
            {"Status"}
            {!dropdownOutsideClick?.isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                color="#4a4a4a"
                fill="none"
              >
                <path
                  d="M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"
                  stroke="#4a4a4a"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                color="#4a4a4a"
                fill="none"
              >
                <path
                  d="M17.9998 15C17.9998 15 13.5809 9.00001 11.9998 9C10.4187 8.99999 5.99985 15 5.99985 15"
                  stroke="#4a4a4a"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            )}
          </span>
        </div>
      </Tooltip>

      {/* Dropdown List */}
      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#D8D8D8] rounded-lg w-[150px] z-50">
          <ul>
            {statusOptions?.map((option) => (
              <li
                key={option?.value}
                className={`flex items-center m-1 rounded-lg justify-between px-4 py-2 hover:bg-[#F3E7FF] cursor-pointer text-left ${
                  selected === option ? "bg-[#F3E7FF]" : ""
                }`}
                onClick={() => handleOptionSelect(option)}
              >
                <span>{option?.label}</span>

                {/* Always render the tick container, conditionally fill it */}
                <span className="w-5 h-5 flex items-center justify-center">
                  <span
                    className={`rounded-full flex items-center justify-center text-sm ${
                      selected === option ? " text-[#000000]" : "invisible"
                    }`}
                  >
                    ✓
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};



export const TaskTypeDropdown = ({ selectedValue, onSelect, label = "Select Task Type" }) => {
  const dispatch = useDispatch();
  const taskTypes = useMasterData("49"); // Fetch task types for type: 49
  const [selected, setSelected] = useState(selectedValue || "");
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isAddingType, setIsAddingType] = useState(false);
  const [newType, setNewType] = useState("");
  const dropdownOutsideClick = OutsideClick();

  // Update selected state when selectedValue changes
  useEffect(() => {
    if (selectedValue) {
      const foundOption = taskTypes?.find((opt) => opt.label === selectedValue);
      setSelected(foundOption || { label: selectedValue });
    }
  }, [selectedValue, taskTypes]);

  // Handle dropdown toggle
  const handleToggle = () => {
    setIsOpen(!isOpen);
    setIsAddingType(false); // Reset add type mode when toggling
    setSearchTerm(""); // Clear search term
  };

  // Handle option selection
  const handleOptionSelect = (value) => {
    setSelected(value);
    onSelect(value?.label || value); // Pass label or custom value
    setIsOpen(false);
    setIsAddingType(false);
  };

  // Handle adding a new task type
  const handleAddType = async () => {
    if (newType.trim()) {
      try {
        await dispatch(addMaster({ userData: { type: 49, name: newType } }));
        await dispatch(fetchMaster({ type: 49 })); // Refresh task types
        handleOptionSelect({ label: newType }); // Select the new type
        setNewType("");
      } catch (error) {
        console.error("Failed to add task type:", error);
      }
    }
  };

  // Filter options based on search term
  const filteredOptions = taskTypes?.filter((option) =>
    option?.label?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="relative"
      ref={dropdownOutsideClick?.ref}
      style={{ marginLeft: "-20px" }}
    >
      <div
        className="h-10 flex items-center justify-between gap-2 rounded-lg px-3 py-2 cursor-pointer sm:w-[150px] lg:w-[200px] ml-[38px]"
        onClick={handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        <div className="flex items-center gap-2">
          <span className={`text-gray-400 ${selected ? "text-gray-700" : ""}`}>
            {selected?.label || label}
          </span>
        </div>
        <div className="ml-auto cursor-pointer">
          {isOpen ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          )}
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#0000004D] rounded-lg w-[310px] sm:w-[150px] md:w-[200px] z-50 ml-[40px]">
          {isAddingType ? (
            <div className="p-2 border-b border-gray-300">
              <input
                type="text"
                className="w-full p-2 border rounded outline-none"
                placeholder="Enter new task type"
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddType();
                  }
                }}
              />
              <div className="flex justify-end gap-2 mt-2">
                <button
                  className="px-3 py-1 text-sm bg-gray-200 rounded"
                  onClick={() => setIsAddingType(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-3 py-1 text-sm bg-blue-500 text-white rounded"
                  onClick={handleAddType}
                  disabled={!newType.trim()}
                >
                  Add
                </button>
              </div>
            </div>
          ) : (
            <>
              <input
                type="text"
                className="w-full p-2 border-b border-gray-300 outline-none"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <ul className="max-h-60 overflow-y-auto">
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-left text-blue-500"
                  onClick={() => setIsAddingType(true)}
                >
                  + Add New Task Type
                </li>
                {filteredOptions?.length > 0 ? (
                  filteredOptions.map((option) => (
                    <li
                      key={option.id}
                      className={`px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${
                        selected?.id === option?.id ? "bg-gray-200" : ""
                      }`}
                      onClick={() => handleOptionSelect(option)}
                    >
                      {option?.label}
                    </li>
                  ))
                ) : (
                  <li className="px-4 py-2 text-gray-500">No results found</li>
                )}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
};







