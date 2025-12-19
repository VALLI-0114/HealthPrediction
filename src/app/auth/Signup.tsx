import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "./authservice";
import { CheckCircle, Loader2 } from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    roll: "",
    age: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    setError("");

    if (!form.name || !form.roll || !form.age || !form.password) {
      setError("All fields are required");
      return;
    }

    if (+form.age < 5 || +form.age > 22) {
      setError("Age must be between 5 and 22");
      return;
    }

    try {
      setLoading(true);

      await signupUser({
        name: form.name,
        roll: form.roll,
        age: Number(form.age),
        password: form.password,
      });

      setSuccess(true);

      // Redirect after success animation
      setTimeout(() => {
        navigate("/login");
      }, 1800);
    } catch {
      setError("Signup failed. Roll number may already exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-white">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-purple-100">

        {/* SUCCESS VIEW */}
        {success ? (
          <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
            <CheckCircle className="w-16 h-16 text-green-500 animate-scale-in" />
            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              Signup Successful
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Redirecting to login...
            </p>
          </div>
        ) : (
          <>
            {/* HEADER */}
            <div className="text-center mb-6">
              <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
                ♥
              </div>
              <h1 className="mt-4 text-xl font-semibold text-gray-800">
                Create Your Account
              </h1>
              <p className="text-sm text-gray-500">
                Women’s Health Intelligence Platform
              </p>
            </div>

            {/* FORM */}
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Roll Number / ID"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
                onChange={(e) =>
                  setForm({ ...form, roll: e.target.value })
                }
              />

              <input
                type="number"
                placeholder="Age (5–22)"
                min={5}
                max={22}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
                onChange={(e) =>
                  setForm({ ...form, age: e.target.value })
                }
              />

              <input
                type="password"
                placeholder="Password (min 6 chars)"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-400 outline-none"
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />

              {error && (
                <p className="text-sm text-red-500">{error}</p>
              )}

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full mt-2 py-2 rounded-lg text-white font-medium bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  "Sign Up"
                )}
              </button>
            </div>

            {/* FOOTER */}
            <div className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-purple-600 cursor-pointer hover:underline"
              >
                Login here
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
