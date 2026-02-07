"use client";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { OutsideClick } from "../OutsideClick/OutsideClick";
import { fetchUsers } from "@/app/store/userSlice";
import { useDispatch, useSelector } from "react-redux";


export const Dropdown03 = ({ options, selectedValue, onSelect, label, icon, type }) => {
  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Handle option selection
  const handleOptionSelect = (option) => {
    setSelected(option);
    onSelect(option?.id || "");
    dropdownOutsideClick.handleToggle();
  };

  // Sync selected state with selectedValue
  useEffect(() => {
    console.log("Dropdown03 options:", options);
    console.log("Dropdown03 selectedValue:", selectedValue);
    if (selectedValue) {
      const foundOption = options?.find((option) => String(option.id) === String(selectedValue));
      console.log("Dropdown03 foundOption:", foundOption);
      setSelected(foundOption || null);
    } else {
      setSelected(null);
    }
  }, [selectedValue, options]);

  // Filter options based on search query
  const filteredOptions = options?.filter((option) =>
    option?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="relative w-[310px] sm:w-[150px] md:w-[200px] ml-[20px]" ref={dropdownOutsideClick?.ref}>
      {/* Dropdown Header */}
      <div
        className="h-10 flex items-center justify-between gap-2 rounded-lg px-3 py-2 cursor-pointer w-full"
        onClick={dropdownOutsideClick?.handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className={`text-gray-400 ${selected ? "text-gray-700" : ""}`}>
            {selected
              ? selected.name || "Unnamed User"
              : selectedValue && !options.find((opt) => String(opt.id) === String(selectedValue))
              ? "User Not Found"
              : label}
          </span>
        </div>
        {selected && (
          <div
            className="ml-2 text-gray-400 hover:text-red-500 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              handleOptionSelect(null);
            }}
          >
            ✕
          </div>
        )}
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
          <ul className="max-h-60 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li
                  key={option?.id}
                  className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${
                    selected?.id === option?.id ? "bg-gray-200" : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option?.name || "Unnamed User"}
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






// Dropdown003.js

// export const Dropdown003 = ({ selectedValue, onSelect, label, icon, options = [], type }) => {
//   const dropdownOutsideClick = OutsideClick();
//   const dispatch = useDispatch();
//   const [selected, setSelected] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   // Only fetch if options are not provided
//   const internalOptions = useSelector((state) =>
//     type === "client" ? state.user?.clientList?.data || [] : state.user?.employeeList?.data || []
//   );

//   useEffect(() => {
//     if (!options.length && type) {
//       const delayDebounceFn = setTimeout(() => {
//         const sendData = {
//           ...(type === "client" ? { is_client: 1 } : { is_employee: 1, status: 0 }),
//           search: searchQuery,
//         };
//         console.log(`Fetching ${type}s with:`, sendData);
//         dispatch(fetchUsers(sendData))
//           .unwrap()
//           .then((response) => console.log(`fetchUsers (${type}) response:`, response))
//           .catch((err) => console.error(`fetchUsers (${type}) error:`, err));
//       }, 300);
//       return () => clearTimeout(delayDebounceFn);
//     }
//   }, [searchQuery, dispatch, type, options.length]);

//   const finalOptions = options.length > 0 ? options : internalOptions;

//   useEffect(() => {
//     if (selectedValue) {
//       const foundOption = finalOptions?.find((option) => String(option.id) === String(selectedValue));
//       setSelected(foundOption || null);
//     } else {
//       setSelected(null);
//     }
//   }, [selectedValue, finalOptions]);

//   const filteredOptions = finalOptions?.filter((option) =>
//     option?.name?.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const handleOptionSelect = (option) => {
//     setSelected(option);
//     onSelect(option?.id);
//     dropdownOutsideClick.handleToggle();
//   };

//   return (
//     <div className="relative w-[310px] sm:w-[150px] md:w-[200px] ml-[20px]" ref={dropdownOutsideClick?.ref}>
//       <div
//         className="h-10 flex items-center justify-between gap-2 rounded-lg px-3 py-2 cursor-pointer w-full"
//         onClick={dropdownOutsideClick?.handleToggle}
//         ref={dropdownOutsideClick?.buttonRef}
//       >
//         <div className="flex items-center gap-2">
//           {icon}
//           <span className={`text-gray-400 ${selected ? "text-gray-700" : ""}`}>
//             {selected ? `${selected?.name}` : label}
//           </span>
//         </div>
//         <div className="ml-auto cursor-pointer" onClick={dropdownOutsideClick?.handleToggle}>
//           {dropdownOutsideClick?.isOpen ? (
//             <ChevronUp className="w-4 h-4 text-gray-500" />
//           ) : (
//             <ChevronDown className="w-4 h-4 text-gray-500" />
//           )}
//         </div>
//       </div>
//       {dropdownOutsideClick?.isOpen && (
//         <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#0000004D] rounded-lg w-full z-50">
//           <div className="flex items-center border-b border-[#0000004D] px-3 py-2">
//             <Search className="w-4 h-4 text-gray-500 mr-2" />
//             <input
//               type="text"
//               className="w-full outline-none text-sm"
//               placeholder="Search..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//           </div>
//           <ul className="max-h-60 overflow-y-auto">
//             {filteredOptions?.length > 0 ? (
//               filteredOptions?.map((option) => (
//                 <li
//                   key={option?.id}
//                   className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${
//                     selected?.id === option?.id ? "bg-gray-200" : ""
//                   }`}
//                   onClick={() => handleOptionSelect(option)}
//                 >
//                   {`${option?.name}`}
//                 </li>
//               ))
//             ) : (
//               <li className="px-4 py-2 text-gray-500 text-sm">No results found</li>
//             )}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };


export const Dropdown003 = ({ selectedValue, onSelect, label, icon, options = [], type }) => {
  const dispatch = useDispatch();
  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch internal options from Redux
  const internalOptions = useSelector((state) =>
    type === "client" ? state.user?.clientList?.data || [] : state.user?.employeeList?.data || []
  );

  // Memoize finalOptions to ensure stability
  const finalOptions = useMemo(() => (options.length > 0 ? options : internalOptions), [options, internalOptions]);

  // Fetch users when options are not provided
  useEffect(() => {
    if (!options.length && type) {
      const delayDebounceFn = setTimeout(() => {
        const sendData = {
          ...(type === "client" ? { is_client: 1 } : { is_employee: 1, status: 0 }),
          search: searchQuery,
        };
        console.log(`Fetching ${type}s with:`, sendData);
        dispatch(fetchUsers(sendData))
          .unwrap()
          .then((response) => console.log(`fetchUsers (${type}) response:`, response))
          .catch((err) => console.error(`fetchUsers (${type}) error:`, err));
      }, 300);
      return () => clearTimeout(delayDebounceFn);
    }
  }, [searchQuery, dispatch, type, options.length]);

  // Update selected state when selectedValue changes
  useEffect(() => {
    if (selectedValue) {
      const foundOption = finalOptions.find((option) => String(option.id) === String(selectedValue));
      if (foundOption && foundOption.id !== selected?.id) {
        setSelected(foundOption);
      } else if (!foundOption && selected !== null) {
        setSelected(null);
      }
    } else if (selected !== null) {
      setSelected(null);
    }
  }, [selectedValue, finalOptions, selected?.id]);

  // Filter options based on search query
  const filteredOptions = finalOptions.filter((option) =>
    option?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOptionSelect = (option) => {
    setSelected(option);
    onSelect(option?.id);
    dropdownOutsideClick.handleToggle();
  };

  return (
    <div className="relative w-[310px] sm:w-[150px] md:w-[200px] ml-[20px]" ref={dropdownOutsideClick?.ref}>
      <div
        className="h-10 flex items-center justify-between gap-2 rounded-lg px-3 py-2 cursor-pointer w-full"
        onClick={dropdownOutsideClick?.handleToggle}
        ref={dropdownOutsideClick?.buttonRef}
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className={`text-gray-400 ${selected ? "text-gray-700" : ""}`}>
            {selected ? `${selected?.name}` : label}
          </span>
        </div>
        <div className="ml-auto cursor-pointer" onClick={dropdownOutsideClick?.handleToggle}>
          {dropdownOutsideClick?.isOpen ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          )}
        </div>
      </div>
      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-2 bg-white shadow-lg border border-[#0000004D] rounded-lg w-full z-50">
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
          <ul className="max-h-60 overflow-y-auto">
            {filteredOptions?.length > 0 ? (
              filteredOptions?.map((option) => (
                <li
                  key={option?.id}
                  className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${
                    selected?.id === option?.id ? "bg-gray-200" : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {`${option?.name}`}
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

