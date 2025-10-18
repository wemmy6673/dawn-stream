import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Home,
  Film,
  Brain,
  BarChart3,
  Settings,
  Info,
} from "lucide-react";
import DawnLogo from "../assets/DawnLogo.png";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: "Dashboard", icon: <Home size={20} /> },
    { name: "Library", icon: <Film size={20} /> },
    { name: "Recommendations", icon: <Brain size={20} /> },
    { name: "Metrics", icon: <BarChart3 size={20} /> },
    { name: "Settings", icon: <Settings size={20} /> },
    { name: "About", icon: <Info size={20} /> },
  ];

  return (
    <>
      
      <div className="z-50 lg:hidden fixed top-4 right-4">
        <button
          onClick={toggleSidebar}
          className="p-2 bg-gray-800 text-white rounded-md focus:outline-none"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

    
      <aside className="hidden lg:flex lg:flex-col lg:w-[20%] bg-gray-800 p-4 space-y-2 text-white h-screen top-0 left-0">
        <div className="flex flex-row items-center justify-start space-x-2 mb-4">
          <img
            src={DawnLogo}
            alt="Dawn Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-2xl font-semibold text-orange-400">
            DawnStream
          </h1>
        </div>

        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`flex items-center gap-3 p-3 rounded-lg w-full text-left transition 
              ${
                activeTab === item.name
                  ? "bg-orange-400 text-gray-900"
                  : "hover:bg-gray-700"
              }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        ))}
      </aside>

      {/* Animated Sidebar for Mobile */}
      <motion.aside
        initial={{ x: "-100%" }}
        animate={{ x: isOpen ? "0%" : "-100%" }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 h-full w-64 bg-gray-800 flex flex-col p-4 space-y-2 text-white z-40 lg:hidden"
      >
        <div className="flex flex-row items-center justify-start space-x-2 mb-4">
          <img
            src={DawnLogo}
            alt="Dawn Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-2xl font-semibold text-orange-400">
            DawnStream
          </h1>
        </div>

        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => {
              setActiveTab(item.name);
              setIsOpen(false);
            }}
            className={`flex items-center gap-3 p-3 rounded-lg w-full text-left transition 
              ${
                activeTab === item.name
                  ? "bg-orange-400 text-gray-900"
                  : "hover:bg-gray-700"
              }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        ))}
      </motion.aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-30 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </>
  );
};

export default Sidebar;