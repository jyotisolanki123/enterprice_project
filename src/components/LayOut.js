"use client"
import { useDispatch, useSelector } from "react-redux";
import NavBar from "./navBar";
import { fetchMaster } from "@/app/store/masterSlice";
import { useEffect } from "react";


const LayOut = ({ children }) => {
  const dispatch = useDispatch()
  const alreadyFetched = useSelector((state) => state.master.fetched);
  useEffect(() => {
    if (!alreadyFetched) {
      dispatch(fetchMaster());
    }

  }, [])
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <div
        style={{ minHeight: "calc(100vh - 80px)" }}
        className="flex flex-col min-h-screen px-2 mt-20 pt-3 sm:px-6 md:px-10 lg:px-14 xl:px-20 xl:py-10 pb-6 sm:pb-10 gap-8 sm:gap-12 md:gap-16">
        {children}

      </div>
    </div>
  );
};

export default LayOut;
