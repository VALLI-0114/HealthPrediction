import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "./authservice";
import { useAuth } from "../context/AuthContext";
import React from "react";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // 1️⃣ Add language state (read-only from localStorage)
  const [lang] = useState(localStorage.getItem("lang") || "en");

  // 2️⃣ Add translations object
  const translations = {
    en: {
      title: "Women’s Health Intelligence",
      subtitle: "Secure Login for Health Monitoring",
      namePlaceholder: "Name / Roll Number",
      passwordPlaceholder: "Password",
      login: "Login",
      error: "Invalid credentials. Please try again.",
      newUser: "New user?",
      create: "Create an account",
    },
    te: {
      title: "మహిళల ఆరోగ్య మేధస్సు",
      subtitle: "ఆరోగ్య పర్యవేక్షణకు సురక్షిత లాగిన్",
      namePlaceholder: "పేరు / రోల్ నంబర్",
      passwordPlaceholder: "పాస్‌వర్డ్",
      login: "లాగిన్",
      error: "తప్పు వివరాలు. మళ్లీ ప్రయత్నించండి.",
      newUser: "కొత్త వినియోగదారా?",
      create: "ఖాతా సృష్టించండి",
    },
    hi: {
      title: "महिला स्वास्थ्य बुद्धिमत्ता",
      subtitle: "स्वास्थ्य निगरानी के लिए सुरक्षित लॉगिन",
      namePlaceholder: "नाम / रोल नंबर",
      passwordPlaceholder: "पासवर्ड",
      login: "लॉगिन",
      error: "गलत जानकारी। कृपया पुनः प्रयास करें।",
      newUser: "नए उपयोगकर्ता?",
      create: "खाता बनाएं",
    },
  };

  // 3️⃣ Get current language translations
  const t = translations[lang];

  // ✅ CHANGE 1: Rename 'name' to 'identifier'
  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async () => {
    // ✅ CHANGE 2: Basic Validation
    if (!form.identifier || !form.password) {
      setError(t.error);
      return;
    }

    try {
      const user = await loginUser(form);
      login(user);

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      // 4️⃣ Use translated error message
      setError(t.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-white">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-purple-100">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
            ♥
          </div>
          <h1 className="mt-4 text-xl font-semibold text-gray-800">
            {t.title}
          </h1>
          <p className="text-sm text-gray-500">
            {t.subtitle}
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder={t.namePlaceholder}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            // ✅ CHANGE 1: Update identifier
            onChange={(e) =>
              setForm({ ...form, identifier: e.target.value })
            }
          />

          <input
            type="password"
            placeholder={t.passwordPlaceholder}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            onClick={handleSubmit}
            className="w-full mt-2 py-2 rounded-lg text-white font-medium bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition"
          >
            {t.login}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          {t.newUser}{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-purple-600 cursor-pointer hover:underline"
          >
            {t.create}
          </span>
        </div>
      </div>
    </div>
  );
}