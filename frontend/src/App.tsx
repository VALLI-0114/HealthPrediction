import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* ================= AUTH ================= */
import Login from "./app/auth/Login";
import Signup from "./app/auth/Signup";
import ProtectedRoute from "./app/auth/ProtectedRoute";
import { AuthProvider } from "./app/context/AuthContext";
import { HealthProvider } from "./app/context/HealthContext";

/* ================= PAGES ================= */
import UserDashboard from "./app/pages/UserDashboard";
import BlockchainRecords from "./app/pages/BlockchainRecords";
import PopulationAnalytics from "./app/pages/PopulationAnalytics";
import AdminDashboard from "./app/pages/AdminDashboard";
import AnaemiaCheck from "./app/pages/AnemiaCheck";
import PCODCheck from "./app/pages/PCODCheck";
import CombinedCheck from "./app/pages/CombinedCheck";
import Profile from "./app/pages/Profile";

/* ================= ROOT ================= */
export default function App() {
  return (
    <AuthProvider>
      <HealthProvider>
        <BrowserRouter>
          <Routes>
            {/* ---------- Public Routes ---------- */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* ---------- User Protected Routes ---------- */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/blockchain"
              element={
                <ProtectedRoute>
                  <BlockchainRecords />
                </ProtectedRoute>
              }
            />

            <Route
              path="/anaemia-check"
              element={
                <ProtectedRoute>
                  <AnaemiaCheck />
                </ProtectedRoute>
              }
            />

            <Route
              path="/pcod-check"
              element={
                <ProtectedRoute>
                  <PCODCheck />
                </ProtectedRoute>
              }
            />

            <Route
              path="/combined-check"
              element={
                <ProtectedRoute>
                  <CombinedCheck />
                </ProtectedRoute>
              }
            />

            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <PopulationAnalytics />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            {/* ---------- Admin Protected Routes ---------- */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* ---------- Fallback Route ---------- */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>
      </HealthProvider>
    </AuthProvider>
  );
}