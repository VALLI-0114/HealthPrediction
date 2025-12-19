import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* ================= AUTH ================= */
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import { AuthProvider, useAuth } from "./context/AuthContext";

/* ================= ICONS ================= */
import {
  BarChart3,
  Shield,
  Activity,
  Sparkles,
} from "lucide-react";

/* ================= UI ================= */
import { Navbar } from "./components/ui/Navbar";
import { HealthVitalsPanel } from "./components/ui/HealthVitalsPanel";
import { AIRiskPrediction } from "./components/ui/AIRiskPrediction";
import { MenstrualHealthTracker } from "./components/ui/MenstrualHealthTracker";
import { PCODQuestionnaire } from "./components/ui/PCODQuestionnaire";
import { LifestyleMonitor } from "./components/ui/LifestyleMonitor";
import { NutritionDiet } from "./components/ui/NutritionDiet";
import { EducationAttendance } from "./components/ui/EducationAttendance";
import { HospitalReferrals } from "./components/ui/HospitalReferrals";
import { BlockchainIntegration } from "./components/ui/BlockchainIntegration";
import { PopulationAnalytics } from "./components/ui/PopulationAnalytics";

/* ================= PROTECTED ROUTE ================= */
function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

/* ================= DASHBOARD ================= */
function Dashboard() {
  const { user } = useAuth(); // 🔥 GET LOGGED-IN USER

  const [isDark, setIsDark] = useState(false);
  const [bmi, setBmi] = useState(18.7);
  const [hb, setHb] = useState(11.5);
  const [irregularCycles, setIrregularCycles] = useState(false);
  const [pcodSymptoms, setPcodSymptoms] = useState(0);
  const [activeView, setActiveView] =
    useState<"dashboard" | "blockchain" | "population">("dashboard");

  return (
    <div
      className={`min-h-screen ${
        isDark
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100"
      }`}
    >
      {/* ✅ REAL USER NAME HERE */}
      <Navbar
        isDark={isDark}
        toggleTheme={() => setIsDark(!isDark)}
        userName={user?.name}
      />

      {/* Welcome Banner */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="rounded-xl p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <Sparkles />
            <h2 className="text-xl font-semibold">
              Welcome {user?.name}
            </h2>
          </div>
          <p className="mt-2 text-sm">
            AI-powered Anaemia & PCOD risk monitoring platform
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6 flex gap-2">
        {[
          { id: "dashboard", label: "Health Dashboard", icon: Activity },
          { id: "blockchain", label: "Blockchain Records", icon: Shield },
          { id: "population", label: "Population Analytics", icon: BarChart3 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveView(tab.id as any)}
            className={`flex-1 p-3 rounded-lg flex justify-center items-center gap-2 ${
              activeView === tab.id
                ? "bg-purple-600 text-white"
                : "bg-white text-purple-700"
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto p-6">
        {activeView === "dashboard" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <HealthVitalsPanel
              onVitalsChange={(v: any) => {
                setBmi(v.bmi);
                setHb(v.hb);
              }}
              isDark={isDark}
            />

            <AIRiskPrediction
              bmi={bmi}
              hb={hb}
              irregularCycles={irregularCycles}
              pcodSymptoms={pcodSymptoms}
              isDark={isDark}
            />

            <MenstrualHealthTracker
              onCycleChange={setIrregularCycles}
              isDark={isDark}
            />
            <PCODQuestionnaire
              onSymptomsChange={setPcodSymptoms}
              isDark={isDark}
            />
            <LifestyleMonitor isDark={isDark} />
            <NutritionDiet isDark={isDark} />
            <EducationAttendance isDark={isDark} />
            <HospitalReferrals isDark={isDark} />
          </div>
        )}

        {activeView === "blockchain" && (
          <BlockchainIntegration isDark={isDark} />
        )}

        {activeView === "population" && (
          <PopulationAnalytics isDark={isDark} />
        )}
      </main>
    </div>
  );
}

/* ================= ROOT APP ================= */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
