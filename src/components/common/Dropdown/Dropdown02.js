import { useEffect, useState, useCallback } from "react";
import { ChevronDown, ChevronUp, X, Search, Plus } from "lucide-react";
import { OutsideClick } from "../OutsideClick/OutsideClick"; // Ensure this is properly implemented
import { fetchUsers, fetchUsersProjects } from "@/app/store/userSlice";
import { useDebounceSearch } from "../Helper/HelperFunction";
import { useDispatch, useSelector } from "react-redux";

export const Dropdown02 = ({
  options,
  selectedValues,
  onSelect,
  label,
  icon,
  collaboration,
}) => {
  const dropdownOutsideClick = OutsideClick();
  const [selected, setSelected] = useState([]);

  const handleOptionSelect = (option) => {
    setSelected((prev = []) => {
      const isAlreadySelected = prev?.some(
        (user) => user?.label === option?.label
      );
      return isAlreadySelected
        ? prev?.filter((user) => user?.label !== option?.label)
        : [...prev, option];
    });
  };

  useEffect(() => {
    onSelect(selected?.map((item) => item?.label));
  }, [selected]);

  const removeSelected = (labelToRemove) => {
    const updatedSelection = selected.filter(
      (item) => item.label !== labelToRemove
    );
    setSelected(updatedSelection);
    onSelect(updatedSelection);
  };

  useEffect(() => {
    if (
      Array.isArray(selectedValues) &&
      selectedValues.length > 0 &&
      options?.length > 0
    ) {
      const selectedUsers = options.filter((user) =>
        selectedValues.includes(user?.label)
      );

      if (JSON.stringify(selectedUsers) !== JSON.stringify(selected)) {
        setSelected(selectedUsers);
      }
    }
  }, [selectedValues, options]);

  return (
    <div
      className={`relative sm:w-[150px] lg:w-[200px] ${
        collaboration ? "ml-[0px]" : "ml-[20px]"
      }`}
      ref={dropdownOutsideClick?.ref}
    >
      {/* Dropdown Header */}
      <div
        className="h-10 flex min900 items-center justify-between gap-2 px-3 py-2 cursor-pointer  sm:w-[350px] lg:w-[200px]  "
        ref={dropdownOutsideClick?.buttonRef}
        onClick={dropdownOutsideClick?.handleToggle}
      >
        <div className="flex items-center gap-2 flex-wrap">
          {icon}
          {selected?.length > 0 ? (
            selected?.map((item) => (
              <div
                key={item.id}
                className="flex items-center bg-gray-200 text-gray-700 rounded-md px-2 py-1 text-sm"
              >
                {item.label}
                <X
                  className="w-4 h-4 ml-2 cursor-pointer text-gray-500 hover:text-gray-700"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeSelected(item.label);
                  }}
                />
              </div>
            ))
          ) : (
            <span className="text-gray-400">{label}</span>
          )}
        </div>

        {/* Toggle Icon */}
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
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-200 rounded-lg w-full z-50 mb-4">
          <ul className="max-h-60 overflow-y-auto">
            {options?.length > 0 ? (
              options.map((option) => (
                <li
                  key={option.id}
                  className={`flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${
                    selected.find((item) => item.label === option.label)
                      ? "bg-[#F5ECFF]"
                      : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option.label}
                  <span>
                    {selected.find((item) => item.label === option.label)
                      ? "✔"
                      : ""}
                  </span>
                </li>
              ))
            ) : (
              <li className="px-4 py-2 text-gray-500 text-sm">
                No results found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};




export const Dropdown002 = ({ selectedValues, onSelect, label, project_id }) => {
  const dropdownOutsideClick = OutsideClick();
  const usersList = useSelector((state) => state.user?.employeeList?.data || []);
  const [selected, setSelected] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Sync selected state with selectedValues
  useEffect(() => {
    console.log("Dropdown002 selectedValues:", selectedValues);
    console.log("Dropdown002 usersList:", usersList);
    if (Array.isArray(selectedValues) && selectedValues.length > 0 && usersList.length > 0) {
      const selectedUsers = usersList.filter((user) =>
        selectedValues.map(String).includes(String(user.id))
      );
      console.log("Dropdown002 selectedUsers:", selectedUsers);
      // Only update if selected users have changed to avoid infinite renders
      if (
        JSON.stringify(selected.map((user) => user.id).sort()) !==
        JSON.stringify(selectedUsers.map((user) => user.id).sort())
      ) {
        setSelected(selectedUsers);
      }
    } else if (!selectedValues || selectedValues.length === 0) {
      setSelected([]);
    }
  }, [selectedValues, usersList]); // Removed 'selected' from dependencies to prevent loop

  const handleOptionSelect = (option) => {
    setSelected((prev = []) => {
      const isAlreadySelected = prev.some((user) => user?.id === option?.id);
      const updatedSelection = isAlreadySelected
        ? prev.filter((user) => user?.id !== option?.id)
        : [...prev, option];
      onSelect(updatedSelection.map((user) => String(user.id)));
      return updatedSelection;
    });
  };

  const removeSelected = (id) => {
    const updatedSelection = selected.filter((user) => user.id !== id);
    setSelected(updatedSelection);
    onSelect(updatedSelection.map((user) => String(user.id)));
  };

  // Filter options based on search query
  const filteredOptions =
    usersList?.filter((option) =>
      option?.name?.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

  return (
    <div
      className="relative w-[310px] sm:w-[150px] md:w-[200px] ml-[20px]"
      ref={dropdownOutsideClick?.ref}
    >
      <div
        className="h-auto min-h-10 flex items-center gap-2 rounded-lg px-3 py-2 cursor-pointer w-full flex-wrap"
        ref={dropdownOutsideClick?.buttonRef}
        onClick={dropdownOutsideClick?.handleToggle}
      >
        <div className="flex items-center gap-2 flex-wrap">
          {selected?.length > 0 ? (
            selected?.map((user, index) => (
              <div
                key={user?.id || `option-${index}`}
                className="flex items-center bg-gray-200 rounded-md px-2 py-1"
              >
                {user?.name || "Unnamed User"}
                <span
                  className="w-3 h-3 ml-2 mb-2 cursor-pointer text-gray-500 hover:text-gray-700"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeSelected(user.id);
                  }}
                >
                  ✕
                </span>
              </div>
            ))
          ) : Array.isArray(selectedValues) && selectedValues.length > 0 && !selected.length ? (
            <span className="text-gray-400">Users Not Found</span>
          ) : (
            <span className="text-gray-400">{label}</span>
          )}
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
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-200 rounded-lg w-full z-50 mb-4">
          <div className="flex items-center border-b border-gray-400 px-3 py-2">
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
              filteredOptions?.map((option, index) => (
                <li
                  key={option?.id || `option-${index}`}
                  className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer ${
                    selected?.some((user) => user?.id === option?.id)
                      ? "bg-gray-200"
                      : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option?.name || "Unnamed User"}
                </li>
              ))
            ) : (
              <p className="px-4 py-2 text-gray-500 text-sm">
                No results found
              </p>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

// export const Dropdown002 = ({ selectedValue, onSelect, label, project_id }) => {
//   const dropdownOutsideClick = OutsideClick();
//   const usersList = useSelector(
//     (state) => state.user?.employeeList?.data || []
//   );
//   const [selected, setSelected] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");

//   // Sync selected state with selectedValue
//   useEffect(() => {
//     console.log("Dropdown002 selectedValue:", selectedValue);
//     console.log("Dropdown002 usersList:", usersList);
//     if (
//       Array.isArray(selectedValue) &&
//       selectedValue.length > 0 &&
//       usersList.length > 0
//     ) {
//       const selectedUsers = usersList.filter((user) =>
//         selectedValue.includes(String(user.id))
//       );
//       console.log("Dropdown002 selectedUsers:", selectedUsers);
//       if (
//         JSON.stringify(selected.map((user) => user.id).sort()) !==
//         JSON.stringify(selectedUsers.map((user) => user.id).sort())
//       ) {
//         setSelected(selectedUsers);
//       }
//     } else if (selectedValue.length === 0 && selected.length > 0) {
//       setSelected([]);
//     }
//   }, [selectedValue, usersList, selected]);

//   const handleOptionSelect = (option) => {
//     setSelected((prev = []) => {
//       const isAlreadySelected = prev.some((user) => user?.id === option?.id);
//       const updatedSelection = isAlreadySelected
//         ? prev.filter((user) => user?.id !== option?.id)
//         : [...prev, option];
//       setTimeout(() => {
//         onSelect(updatedSelection.map((user) => String(user.id)));
//       }, 0);
//       return updatedSelection;
//     });
//   };

//   const removeSelected = (id) => {
//     const updatedSelection = selected.filter((user) => user.id !== id);
//     setSelected(updatedSelection);
//     setTimeout(() => {
//       onSelect(updatedSelection.map((user) => String(user.id)));
//     }, 0);
//   };

//   // Filter options based on search query
//   const filteredOptions =
//     usersList?.filter((option) =>
//       option?.name?.toLowerCase().includes(searchQuery.toLowerCase())
//     ) || [];

//   return (
//     <div
//       className="relative w-[310px] sm:w-[150px] md:w-[200px] ml-[20px]"
//       ref={dropdownOutsideClick?.ref}
//     >
//       <div
//         className="h-auto min-h-10 flex items-center gap-2 rounded-lg px-3 py-2 cursor-pointer w-full flex-wrap"
//         ref={dropdownOutsideClick?.buttonRef}
//         onClick={dropdownOutsideClick?.handleToggle}
//       >
//         <div className="flex items-center gap-2 flex-wrap">
//           {selected?.length > 0 ? (
//             selected?.map((user, index) => (
//               <div
//                 key={user?.id || `option-${index}`}
//                 className="flex items-center bg-gray-200 rounded-md px-2 py-1"
//               >
//                 {user?.name || "Unnamed User"}
//                 <span
//                   className="w-3 h-3 ml-2 mb-2 cursor-pointer text-gray-500 hover:text-gray-700"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     removeSelected(user.id);
//                   }}
//                 >
//                   ✕
//                 </span>
//               </div>
//             ))
//           ) : selectedValue?.length > 0 && !selected.length ? (
//             <span className="text-gray-400">Users Not Found</span>
//           ) : (
//             <span className="text-gray-400">{label}</span>
//           )}
//         </div>
//         <div className="ml-auto cursor-pointer">
//           {dropdownOutsideClick?.isOpen ? (
//             <ChevronUp className="w-4 h-4 text-gray-500" />
//           ) : (
//             <ChevronDown className="w-4 h-4 text-gray-500" />
//           )}
//         </div>
//       </div>
//       {dropdownOutsideClick?.isOpen && (
//         <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-200 rounded-lg w-full z-50 mb-4">
//           <div className="flex items-center border-b border-gray-400 px-3 py-2">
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
//               filteredOptions?.map((option, index) => (
//                 <li
//                   key={option?.id || `option-${index}`}
//                   className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer ${
//                     selected?.some((user) => user?.id === option?.id)
//                       ? "bg-gray-200"
//                       : ""
//                   }`}
//                   onClick={() => handleOptionSelect(option)}
//                 >
//                   {option?.name || "Unnamed User"}
//                 </li>
//               ))
//             ) : (
//               <p className="px-4 py-2 text-gray-500 text-sm">
//                 No results found
//               </p>
//             )}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };
export const Dropdown0023 = ({
  selectedValue,
  onSelect,
  label,
  project_id,
}) => {
  const dropdownOutsideClick = OutsideClick();
  const dispatch = useDispatch();
  const usersList = useSelector((state) => state.user?.limitedList?.members);
  const [selected, setSelected] = useState(selectedValue || []);
  const [searchQuery, setSearchQuery] = useState("");

  // Debounce function for search
  const debouncedSearch = useDebounceSearch(() => {
    dispatch(
      fetchUsersProjects({
        is_employee: 1,
        search: searchQuery,
        project_id: project_id,
        status: 0,
        is_social_media_user: 1,
      })
    );
  }, 800);

  // Trigger API call when searchQuery changes, but with debounce
  useEffect(() => {
    debouncedSearch();
  }, [searchQuery, project_id]);

  const handleOptionSelect = (option) => {
    setSelected((prev = []) => {
      // Ensure prev is an array
      const isAlreadySelected =
        Array.isArray(prev) && prev?.some((user) => user?.id === option?.id);
      const updatedSelection = isAlreadySelected
        ? prev?.filter((user) => user?.id !== option?.id)
        : [...prev, option];

      onSelect(updatedSelection.map((user) => user.id));
      return updatedSelection;
    });
  };

  const removeSelected = (id) => {
    const updatedSelection = selected?.filter((user) => user.id !== id);
    setSelected(updatedSelection);
    onSelect(updatedSelection.map((user) => user.id)); // Ensure only IDs are passed
  };

  useEffect(() => {
    if (
      Array.isArray(selectedValue) &&
      selectedValue.length > 0 &&
      usersList?.length > 0
    ) {
      const selectedUsers = usersList?.filter((user) =>
        selectedValue?.includes(user?.id)
      );

      if (JSON.stringify(selectedUsers) !== JSON.stringify(selected)) {
        setSelected(selectedUsers);
      }
    }
  }, [selectedValue, usersList]);

  return (
    <div
      className="relative w-[310px] sm:w-[350px] md:w-[400px]"
      ref={dropdownOutsideClick?.ref}
    >
      <div
        className="h-auto min-h-10 flex items-center gap-2 border border-gray-400 rounded-lg px-3 py-2 cursor-pointer w-full flex-wrap"
        ref={dropdownOutsideClick?.buttonRef}
        onClick={dropdownOutsideClick?.handleToggle}
      >
        <div className="flex items-center gap-2 flex-wrap">
          {selected?.length > 0 ? (
            selected?.map((user, index) => (
              <div
                key={user?.id || `option-${index}`}
                className="flex items-center bg-gray-200 rounded-md px-2 py-1"
              >
                {user?.name}
                <span
                  className="w-4 h-4 ml-2 cursor-pointer text-gray-500 hover:text-gray-700"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeSelected(user.id);
                  }}
                >
                  ✕
                </span>
              </div>
            ))
          ) : (
            <span className="text-gray-400">{label}</span>
          )}
        </div>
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
      {dropdownOutsideClick?.isOpen && (
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-gray-200 rounded-lg w-full z-50 mb-4">
          <div className="flex items-center border-b border-gray-400 px-3 py-2">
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
            {usersList?.length > 0 ? (
              usersList?.map((option, index) => (
                <li
                  key={option?.id || `option-${index}`}
                  className={`flex px-4 py-2 hover:bg-gray-100 cursor-pointer ${
                    selected?.some((user) => user?.id === option?.id)
                      ? "bg-gray-200"
                      : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option?.name}
                </li>
              ))
            ) : (
              <p className="px-4 py-2 text-gray-500 text-sm">
                No results found
              </p>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};



export const DropdownSkill02 = ({
  options,
  selectedValues,
  onSelect,
  label,
  icon,
  collaboration,
}) => {
  const dispatch = useDispatch();
  const dropdownOutsideClick = OutsideClick();
  const [newSkill, setNewSkill] = useState("");
  const [localOptions, setLocalOptions] = useState(options || []);

  useEffect(() => {
    setLocalOptions(options || []);
  }, [options]);

  const handleOptionSelect = useCallback(
    (option) => {
      const isAlreadySelected = selectedValues.some(
        (item) => item === option.label
      );
      const updatedSelection = isAlreadySelected
        ? selectedValues.filter((item) => item !== option.label)
        : [...selectedValues, option.label];
      onSelect(updatedSelection);
    },
    [onSelect, selectedValues]
  );

  const handleAddSkill = useCallback(async () => {
    const trimmedSkill = newSkill.trim();
    if (
      trimmedSkill &&
      !localOptions.some(
        (opt) => opt.label.toLowerCase() === trimmedSkill.toLowerCase()
      )
    ) {
      const newOpt = { id: `manual-${Date.now()}`, label: trimmedSkill };
      setLocalOptions((prev) => [...prev, newOpt]);
      try {
        await dispatch(addSkill({ skill: trimmedSkill })).unwrap();
        await dispatch(fetchMasterData("46")).unwrap(); // Refresh skill master data
        console.log(`Added new skill: ${trimmedSkill}`);
      } catch (error) {
        console.error("Failed to add skill:", error);
      }
      handleOptionSelect(newOpt);
    }
    setNewSkill("");
  }, [newSkill, localOptions, handleOptionSelect, dispatch]);

  const removeSelected = useCallback(
    (labelToRemove) => {
      const updatedSelection = selectedValues.filter(
        (item) => item !== labelToRemove
      );
      onSelect(updatedSelection);
    },
    [onSelect, selectedValues]
  );

  return (
    <div
      className={`relative ${
        collaboration
          ? "w-[310px] sm:w-[350px] md:w-[400px]"
          : "sm:w-[350px] md:w-[400px] ml-[0px]"
      }`}
      ref={dropdownOutsideClick?.ref}
    >
      <div
        className="h-auto min-h-10 flex items-center justify-between gap-2 border border-[#0000004D] rounded-lg px-3 py-2 cursor-pointer w-full flex-wrap"
        ref={dropdownOutsideClick?.buttonRef}
        onClick={dropdownOutsideClick?.handleToggle}
      >
        <div className="flex items-center gap-2 flex-wrap">
          {icon}
          {selectedValues?.length > 0 ? (
            selectedValues.map((label) => {
              const item = localOptions.find((opt) => opt.label === label) || {
                id: label,
                label,
              };
              return (
                <div
                  key={item.id}
                  className="flex items-center bg-gray-200 text-gray-700 rounded-md px-2 py-1 text-sm"
                >
                  {item.label}
                  <X
                    className="w-4 h-4 ml-2 cursor-pointer text-gray-500 hover:text-gray-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeSelected(item.label);
                    }}
                  />
                </div>
              );
            })
          ) : (
            <span className="text-gray-400">{label}</span>
          )}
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
        <div className="absolute top-[100%] mt-1 bg-white shadow-lg border border-[#0000004D] rounded-lg w-full z-50 mb-4">
          <div className="flex items-center border-b border-gray-400 px-3 py-2">
            <input
              type="text"
              className="w-full outline-none text-sm"
              placeholder="Add new skill..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newSkill.trim()) {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
            />
            <Plus
              className="w-4 h-4 text-gray-500 cursor-pointer"
              onClick={handleAddSkill}
            />
          </div>
          <ul className="max-h-60 overflow-y-auto">
            {localOptions?.length > 0 ? (
              localOptions.map((option) => (
                <li
                  key={option.id}
                  className={`flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100 cursor-pointer text-left ${
                    selectedValues.includes(option.label) ? "bg-[#F5ECFF]" : ""
                  }`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option.label}
                  <span>{selectedValues.includes(option.label) ? "✔" : ""}</span>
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