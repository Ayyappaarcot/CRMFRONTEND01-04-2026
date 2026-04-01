import {
  LayoutDashboard,
  Users,
  Briefcase,
  ClipboardList,
  BarChart3,
  Settings,
  UserCheck,
  LogOut
} from "lucide-react";

import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {

  const role = localStorage.getItem("role");

  const navigate = useNavigate();

  const location = useLocation();


  // Logout Function
  const handleLogout = () => {

    localStorage.removeItem("role");

    navigate("/login");

  };


  // Active Menu Style
  const menuStyle = (path) =>
    `flex items-center gap-3 p-2 rounded transition ${
      location.pathname === path
        ? "bg-blue-600"
        : "hover:bg-gray-700"
    }`;


  return (

    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col fixed left-0 top-0">


      {/* App Title */}
      <h1 className="text-xl font-bold text-center py-5 border-b border-gray-700">

        CRM Panel

      </h1>


      {/* Sidebar Menu */}
      <ul className="flex-1 p-4 space-y-2 overflow-y-auto">


        {/* Dashboard */}
        <li>
          <Link to="/dashboard" className={menuStyle("/dashboard")}>
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
        </li>


        {/* Admin Dashboard */}
        {(role === "admin" || role === "manager") && (
          <li>
            <Link
              to="/admin-dashboard"
              className={menuStyle("/admin-dashboard")}
            >
              <UserCheck size={18} />
              Admin Dashboard
            </Link>
          </li>
        )}


        {/* Customers */}
        <li>
          <Link to="/customers" className={menuStyle("/customers")}>
            <Users size={18} />
            Customers
          </Link>
        </li>


        {/* Deals */}
        <li>
          <Link to="/deals" className={menuStyle("/deals")}>
            <Briefcase size={18} />
            Deals
          </Link>
        </li>


        {/* Activities */}
        <li>
          <Link to="/activities" className={menuStyle("/activities")}>
            <ClipboardList size={18} />
            Activities
          </Link>
        </li>


        {/* Assign Work */}
        {(role === "admin" || role === "manager") && (
          <li>
            <Link
              to="/assign-work"
              className={menuStyle("/assign-work")}
            >
              <ClipboardList size={18} />
              Assign Work
            </Link>
          </li>
        )}


        {/* Reports */}
        {(role === "admin" || role === "manager") && (
          <li>
            <Link to="/reports" className={menuStyle("/reports")}>
              <BarChart3 size={18} />
              Reports
            </Link>
          </li>
        )}


        {/* Settings */}
        {role === "admin" && (
          <li>
            <Link to="/settings" className={menuStyle("/settings")}>
              <Settings size={18} />
              Settings
            </Link>
          </li>
        )}


        {/* My Work */}
        {role === "employee" && (
          <li>
            <Link to="/my-work" className={menuStyle("/my-work")}>
              <ClipboardList size={18} />
              My Work
            </Link>
          </li>
        )}


      </ul>


      {/* Logout Button */}
      <div className="p-4 border-t border-gray-700">

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full bg-red-500 hover:bg-red-600 p-2 rounded"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </div>

  );

}