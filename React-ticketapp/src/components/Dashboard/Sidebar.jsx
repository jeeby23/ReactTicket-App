import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ToastModal from "@/components/Dashboard/ToastModal";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const handleLogout = () => {
    localStorage.removeItem("ticketapp_session");
    setShowLogoutModal(false);
    navigate("/login");
  };

  return (
    <main>
      <aside
        className={`fixed top-0 left-0 z-50 h-screen flex flex-col bg-gray-700 text-white transition-all duration-300 ease-in-out ${
          collapsed ? "w-10" : "w-60"
        }`}
      >
        {/* Header */}
        <div
          className="flex items-center gap-3 cursor-pointer p-3 rounded-md hover:bg-gray-200 hover:text-black transition-colors duration-200"
          onClick={toggleSidebar}
        >
          {collapsed ? (
            <span className="material-symbols-outlined text-2xl hover:text-black">
              double_arrow
            </span>
          ) : (
            <span className="material-symbols-outlined">
              keyboard_double_arrow_left
            </span>
          )}
          {!collapsed && <span className="font-semibold text-lg">TicketApp</span>}
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 mt-4 flex-1 overflow-y-auto">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-200 hover:text-black transition"
          >
            <span className="material-symbols-outlined text-xl">dashboard</span>
            {!collapsed && <span>Dashboard</span>}
          </Link>

          <Link
           to="/dashboard/tickets"
            className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-200 hover:text-black transition"
          >
            <span className="material-symbols-outlined text-xl">
              confirmation_number
            </span>
            {!collapsed && <span>Tickets</span>}
          </Link>
        </nav>

        {/* Logout */}
        <button
          className="flex items-center gap-3 p-3 rounded-md hover:bg-red-400 transition text-white font-medium shrink-0"
          onClick={() => setShowLogoutModal(true)}
        >
          <span className="material-symbols-outlined text-xl">logout</span>
          {!collapsed && <span>Logout</span>}
        </button>

        {/* Logout Modal */}
        {showLogoutModal && (
          <ToastModal
            title="Are you sure you want to logout?"
            onClose={() => setShowLogoutModal(false)}
            onConfirm={handleLogout}
          />
        )}
      </aside>
    </main>
  );
}