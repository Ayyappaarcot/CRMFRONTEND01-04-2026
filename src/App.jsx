import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./login/Login";

import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Customers from "./pages/Customers";
import Deals from "./pages/Deals";
import Activities from "./pages/Activities";
import AssignWork from "./pages/AssignWork";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import MyWork from "./pages/MyWork";


function App() {

  const [role, setRole] = useState(null);


  /*
  LOAD ROLE FROM STORAGE
  */

  useEffect(() => {

    const storedRole = localStorage.getItem("role");

    setRole(storedRole);

  }, []);


  useEffect(() => {

    const syncRole = () => {

      setRole(localStorage.getItem("role"));

    };


    window.addEventListener("storage", syncRole);
    window.addEventListener("auth-change", syncRole);

    return () => {

      window.removeEventListener("storage", syncRole);
      window.removeEventListener("auth-change", syncRole);

    };

  }, []);


  return (

    <Router>

      <Routes>


        {/* ROOT */}

        <Route
          path="/"
          element={
            role
              ? <Navigate to="/dashboard" />
              : <Navigate to="/login" />
          }
        />


        {/* LOGIN */}

        <Route path="/login" element={<Login />} />


        {/* COMMON */}

        <Route
          path="/dashboard"
          element={role ? <Dashboard /> : <Navigate to="/login" />}
        />


        <Route
          path="/customers"
          element={role ? <Customers /> : <Navigate to="/login" />}
        />


        <Route
          path="/deals"
          element={role ? <Deals /> : <Navigate to="/login" />}
        />


        <Route
          path="/activities"
          element={role ? <Activities /> : <Navigate to="/login" />}
        />


        {/* ADMIN + MANAGER */}

        <Route
          path="/admin-dashboard"
          element={
            role === "admin" || role === "manager"
              ? <AdminDashboard />
              : <Navigate to="/dashboard" />
          }
        />


        <Route
          path="/assign-work"
          element={
            role === "admin" || role === "manager"
              ? <AssignWork />
              : <Navigate to="/dashboard" />
          }
        />


        <Route
          path="/reports"
          element={
            role === "admin" || role === "manager"
              ? <Reports />
              : <Navigate to="/dashboard" />
          }
        />


        {/* ADMIN ONLY */}

        <Route
          path="/settings"
          element={
            role === "admin"
              ? <Settings />
              : <Navigate to="/dashboard" />
          }
        />


        {/* EMPLOYEE ONLY */}

        <Route
          path="/my-work"
          element={
            role === "employee"
              ? <MyWork />
              : <Navigate to="/dashboard" />
          }
        />


      </Routes>

    </Router>

  );

}

export default App;
