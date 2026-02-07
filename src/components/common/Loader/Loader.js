import React from 'react'
import "./Loader.css"
import { FaSadTear } from 'react-icons/fa';

const Loader = () => {
  return (
    <div className="loader">
      <div className="spinner"></div>
    </div>
  );
}

export default Loader

export const ScreenFreezeLoader = () => {


  return (
    <div
      id="mainscreenfreezeloader"
      className="fixed bottom-4 right-4 bg-transparent z-[999999] flex items-center justify-center cursor-progress"
    >
      <div className="data-loader relative w-[100px] h-[100px] flex items-center justify-center">
        <div className="relative w-[80px] h-[15px] flex justify-between">
          <div className="w-[10px] h-[10px] bg-gray-800 rounded-full animate-loader-1"></div>
          <div className="w-[10px] h-[10px] bg-gray-800 rounded-full animate-loader-2"></div>
          <div className="w-[10px] h-[10px] bg-gray-800 rounded-full animate-loader-2"></div>
          <div className="w-[10px] h-[10px] bg-gray-800 rounded-full animate-loader-3"></div>
        </div>
      </div>
    </div>
  );
};


export const DashboardLoader = () => {
  return (
    <div className="p-6 animate-pulse min-h-screen">
      {/* Profile Card */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow mb-6">
        {/* Left: Avatar + Text */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-300" />
          <div>
            <div className="h-4 w-40 bg-gray-300 rounded mb-2" />
            <div className="h-3 w-24 bg-gray-200 rounded" />
          </div>
        </div>

        {/* Right: 3 Buttons */}
        <div className="flex gap-4">
          {Array(3).fill(0).map((_, i) => (
            <div key={i} className="h-10 w-28 bg-gray-300 rounded-md" />
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array(7).fill(0).map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-4 shadow flex justify-between items-center">
            <div className="space-y-2">
              <div className="h-4 w-32 bg-gray-300 rounded" />
              <div className="h-6 w-12 bg-gray-400 rounded" />
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-300" />
          </div>
        ))}
      </div>
    </div>
  )
}



export const NoDashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="text-red-500 mb-4">
        <FaSadTear size={60} />
      </div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">No Dashboard Available</h2>
      <p className="text-gray-500 text-sm">
        Currently, there is no dashboard data available to display.<br />
        Please check back later or try refreshing the page.
      </p>

      <button
        onClick={() => window.location.reload()}
        className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Refresh Page
      </button>
    </div>
  )
}

