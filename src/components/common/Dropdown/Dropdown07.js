"use client";
import React, { useEffect, useState } from "react";
import { OutsideClick } from "../OutsideClick/OutsideClick";
import { ChevronUp, ChevronDown, Search } from "lucide-react";


export const Dropdown07 = ({ options, selectedValue, onSelect, label, icon }) => {

  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState(null); // Store selected object
  const [searchQuery, setSearchQuery] = useState(""); // Store search input

  // Handle option selection and pass the ID
  const handleOptionSelect = (option) => {

    setSelected(option); // Store the selected object
    onSelect(option?.id); // Pass only the ID
    dropdownOutsideClick.handleToggle(); // Close dropdown after selection
  };

  // Update selected state when selectedValue (ID) changes
  useEffect(() => {
    if (selectedValue) {
      // Find the full option object by ID
      const foundOption = options?.find((option) => option.id == selectedValue);
      
      setSelected(foundOption || null);
    } else {
      setSelected(null);
    }
  }, [selectedValue, options]);


  return (
    <div className="relative w-[310px] sm:w-[180px] md:w-[230px] ml-[20px] border border-gray" ref={dropdownOutsideClick?.ref}>
      {/* Dropdown Header */}
      <div className="h-10 flex items-center justify-between gap-2 rounded-lg px-3 py-2 cursor-pointer w-full"
        onClick={dropdownOutsideClick?.handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        <div className="flex items-center gap-2" >
          {icon}
          <span className={`text-gray-400 ${selected ? "text-gray-700" : ""}`} title={selected ? selected.project_name : label}>
            {selected
              ? selected.project_name.length > 15
                ? `${selected.project_name.substring(0, 15)}...`
                : selected.project_name
              : label.length > 15
                ? `${label.substring(0, 15)}...`
                : label}
          </span>
        </div>

        {/* Clear Button */}
        {selected && (
          <div
            className="ml-2 text-gray-400 hover:text-red-500 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation(); // Prevent dropdown toggle
              handleOptionSelect(null); // Clear selection
            }}
          >
            ✕
          </div>
        )}

        {/* Arrow Icon */}
        <div className="ml-auto cursor-pointer" onClick={dropdownOutsideClick?.handleToggle}>
          {dropdownOutsideClick?.isOpen ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          )}
        </div>
      </div>


      {/* Dropdown Menu */}
      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#0000004D] rounded-lg w-full z-50">
          {/* Search Input */}
          <div className="flex items-center border-b border-[#0000004D] px-3 py-2">
            <Search className="w-4 h-4 text-gray-500 mr-2" />
            <input
              type="text"
              className="w-full outline-none text-sm"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Options List */}
          <ul className="max-h-60 overflow-y-auto">
            {options?.length > 0 ? (
              options?.filter((option) =>
                option?.project_name?.toLowerCase().includes(searchQuery.toLowerCase())
              )?.map((option) => (
                <li
                  key={option?.id}
                  className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${selected?.id === option?.id ? "bg-gray-200" : ""
                    }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {`${option?.project_name}`}
                </li>
              ))
            ) : (
              <li className="px-4 py-2 text-gray-500 text-sm">No results found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};