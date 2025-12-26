import React, { useState, useEffect, useMemo } from "react";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

/* ================= INITIAL STATE ================= */
const initialForm = {
  age: "",
  height: "",
  weight: "",
  bmi: "",
  cycle_regularity: "regular",
  cycle_length: "",
  bleeding_days: "",
  symptoms: {},
  weight_gain: false,
  difficulty_losing_weight: false,
  fertility_issues: false,
  pcos_family_history: false,
  stress_level: "moderate",
  sleep_hours: "",
  exercise_frequency: "2-3",
  diet_type: "mixed",
};

export default function PCODCheck() {
  // 1️⃣ Add Language State
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");

  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 2️⃣ Add Translation Dictionary
  const translations = {
    en: {
      title: "PCOD Risk Detection",
      basic: "Basic Health Details",
      menstrual: "Menstrual Details",
      symptoms: "Symptoms Severity",
      analyze: "Analyze PCOD Risk",
      analyzing: "Analyzing...",
      bmi: "BMI",
      errorBasic: "Please fill age, height and weight.",
      errorCycle: "Please enter menstrual cycle details.",
      inputs: {
        age: "Age",
        height: "Height (cm)",
        weight: "Weight (kg)",
        cycleLength: "Cycle Length (days)",
        bleedingDays: "Bleeding Days",
      },
      risk: "RISK",
    },
    te: {
      title: "PCOD ప్రమాద గుర్తింపు",
      basic: "ఆరోగ్య వివరాలు",
      menstrual: "మాసిక వివరాలు",
      symptoms: "లక్షణాల తీవ్రత",
      analyze: "PCOD విశ్లేషణ",
      analyzing: "విశ్లేషిస్తోంది...",
      bmi: "BMI",
      errorBasic: "వయసు, ఎత్తు, బరువు నమోదు చేయండి",
      errorCycle: "మాసిక వివరాలు నమోదు చేయండి",
      inputs: {
        age: "వయసు",
        height: "ఎత్తు (సెం.మీ)",
        weight: "బరువు (కిలోలు)",
        cycleLength: "సైకిల్ వ్యవధి (రోజులు)",
        bleedingDays: "రక్తస్రావం రోజులు",
      },
      risk: "ప్రమాదం",
    },
    hi: {
      title: "PCOD जोखिम जांच",
      basic: "स्वास्थ्य विवरण",
      menstrual: "मासिक विवरण",
      symptoms: "लक्षणों की तीव्रता",
      analyze: "PCOD विश्लेषण",
      analyzing: "विश्लेषण हो रहा है...",
      bmi: "BMI",
      errorBasic: "कृपया आयु, ऊंचाई और वजन भरें",
      errorCycle: "कृपया मासिक विवरण भरें",
      inputs: {
        age: "आयु",
        height: "ऊंचाई (सेमी)",
        weight: "वजन (किग्रा)",
        cycleLength: "चक्र अवधि (दिन)",
        bleedingDays: "रक्तस्राव दिन",
      },
      risk: "जोखिम",
    },
  };

  const t = translations[lang];

  // 3️⃣ Multilingual Symptoms List
  const symptomsList = [
    { id: "irregular_periods", icon: "📅", label: lang === "te" ? "అసమాన మాసిక ధర్మం" : lang === "hi" ? "अनियमित पीरियड्स" : "Irregular periods" },
    { id: "excessive_hair", icon: "💇‍♀️", label: lang === "te" ? "అధిక రోమాలు" : lang === "hi" ? "अधिक बाल" : "Excessive hair growth" },
    { id: "acne", icon: "🩹", label: lang === "te" ? "ముఖం మీద మొటిమలు" : lang === "hi" ? "मुंहासे" : "Acne" },
    { id: "hair_loss", icon: "😞", label: lang === "te" ? "జుట్టు రాలడం" : lang === "hi" ? "बाल झड़ना" : "Hair loss" },
    { id: "dark_skin_patches", icon: "🌑", label: lang === "te" ? "చర్మం నల్లబడటం" : lang === "hi" ? "त्वचा का काला पड़ना" : "Dark skin patches" },
    { id: "mood_swings", icon: "😢", label: lang === "te" ? "భావోద్వేగ మార్పులు" : lang === "hi" ? "मूड स्विंग्स" : "Mood swings" },
    { id: "fatigue", icon: "😴", label: lang === "te" ? "నీరసం" : lang === "hi" ? "थकान" : "Fatigue / Low energy" },
    { id: "pelvic_pain", icon: "😫", label: lang === "te" ? "కడుపు నొప్పి" : lang === "hi" ? "पेट में दर्द" : "Pelvic pain" },
  ];

  /* ================= BMI AUTO ================= */
  useEffect(() => {
    const h = parseFloat(form.height);
    const w = parseFloat(form.weight);
    if (!h || !w) return;
    const bmi = w / Math.pow(h / 100, 2);
    if (bmi > 0) setForm((p) => ({ ...p, bmi: bmi.toFixed(1) }));
  }, [form.height, form.weight]);

  /* ================= HELPERS ================= */
  const updateSymptom = (id, value) =>
    setForm((p) => ({
      ...p,
      symptoms: { ...p.symptoms, [id]: value },
    }));

  // 5️⃣ Updated Validation
  const validate = () => {
    if (!form.age || !form.height || !form.weight)
      return t.errorBasic;
    if (!form.cycle_length || !form.bleeding_days)
      return t.errorCycle;
    return null;
  };

  /* ================= ANALYZE ================= */
  const analyzeData = async () => {
    const err = validate();
    if (err) return setError(err);

    setLoading(true);
    setError(null);
    setResult(null);

    const payload = {
      ...form,
      age: Number(form.age),
      height: Number(form.height),
      weight: Number(form.weight),
      bmi: Number(form.bmi),
      cycle_length: Number(form.cycle_length),
      bleeding_days: Number(form.bleeding_days),
      sleep_hours: Number(form.sleep_hours || 0),
    };

    try {
      const res = await fetch(`${API_BASE}/api/pcod/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");

      setResult({
        riskscore: Math.round(data.risk_score),
        risklevel: data.risk_level,
        recommendations: data.recommendations || [],
        riskfactors: data.risk_factors || [],
        medicalnote: data.medical_note || "Consult a gynecologist for further evaluation.",
      });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  /* ================= RISK COLORS ================= */
  const riskColor = useMemo(() => {
    switch (result?.risklevel?.toLowerCase()) {
      case "high": return { main: "#DC2626", light: "#FEE2E2" };
      case "moderate": return { main: "#F59E0B", light: "#FEF3C7" };
      case "low": return { main: "#10B981", light: "#D1FAE5" };
      default: return { main: "#8B5CF6", light: "#F3E8FF" };
    }
  }, [result]);

  return (
    <div style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "linear-gradient(135deg,#FFF1F2,#FCE7F3,#F3E8FF)",
        fontFamily: "Inter, sans-serif",
      }}>
      <div style={{ maxWidth: 1200, margin: "auto" }}>
        {/* 4️⃣ Page Title */}
        <h1 style={{
            fontSize: 32,
            fontWeight: 800,
            background: "linear-gradient(135deg,#8B5CF6,#EC4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
          🌸 {t.title}
        </h1>

        {error && (
          <div style={{ color: "#DC2626", margin: "16px 0", fontWeight: 600 }}>
            ⚠️ {error}
          </div>
        )}

        {/* BASIC DETAILS */}
        <Section title={t.basic}>
          <Grid cols={3}>
            <InputField label={t.inputs.age} value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
            <InputField label={t.inputs.height} value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} />
            <InputField label={t.inputs.weight} value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
          </Grid>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 16, color: "#4B5563" }}>
            {t.bmi}: {form.bmi || "0.0"}
          </div>
        </Section>

        {/* MENSTRUAL */}
        <Section title={t.menstrual}>
          <Grid cols={2}>
            <InputField label={t.inputs.cycleLength} value={form.cycle_length} onChange={(e) => setForm({ ...form, cycle_length: e.target.value })} />
            <InputField label={t.inputs.bleedingDays} value={form.bleeding_days} onChange={(e) => setForm({ ...form, bleeding_days: e.target.value })} />
          </Grid>
        </Section>

        {/* SYMPTOMS */}
        <Section title={t.symptoms}>
          <Grid cols={2}>
            {symptomsList.map((s) => {
              const val = form.symptoms[s.id] || 0;
              return (
                <div key={s.id} style={{ padding: 16, border: "2px solid #E5E7EB", borderRadius: 12, background: "#fafafa" }}>
                  <div style={{ marginBottom: 8 }}><strong>{s.icon} {s.label}</strong></div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={val}
                    onChange={(e) => updateSymptom(s.id, Number(e.target.value))}
                    style={{ width: "100%", accentColor: "#8B5CF6" }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#9CA3AF" }}>
                    <span>0%</span>
                    <span>{val}%</span>
                    <span>100%</span>
                  </div>
                </div>
              );
            })}
          </Grid>
        </Section>

        {/* 6️⃣ Analyze Button */}
        <button
          onClick={analyzeData}
          disabled={loading}
          style={{
            width: "100%",
            padding: 18,
            marginTop: 24,
            fontSize: 18,
            fontWeight: 700,
            borderRadius: 14,
            cursor: loading ? "not-allowed" : "pointer",
            background: loading ? "#D1D5DB" : "linear-gradient(135deg,#8B5CF6,#EC4899)",
            color: "#fff",
            border: "none",
            boxShadow: "0 10px 15px -3px rgba(139, 92, 246, 0.3)"
          }}
        >
          {loading ? t.analyzing : `📊 ${t.analyze}`}
        </button>

        {/* RESULT */}
        {result && (
          <div style={{
              marginTop: 32,
              padding: 32,
              borderRadius: 20,
              background: riskColor.light,
              border: `3px solid ${riskColor.main}`,
              animation: "slideUp 0.5s ease-out"
            }}>
            {/* 7️⃣ Result Text */}
            <h2 style={{ margin: 0, color: riskColor.main }}>{result.risklevel.toUpperCase()} {t.risk}</h2>
            <h1 style={{ fontSize: 48, margin: "8px 0", color: riskColor.main }}>{result.riskscore}%</h1>

            <div style={{ marginTop: 16 }}>
              <h4 style={{ marginBottom: 8 }}>Risk Factors:</h4>
              <ul style={{ paddingLeft: 20 }}>
                {result.riskfactors.map((r, i) => <li key={i} style={{ marginBottom: 4 }}>{r}</li>)}
              </ul>
            </div>

            <div style={{ marginTop: 16 }}>
              <h4 style={{ marginBottom: 8 }}>Recommendations:</h4>
              {result.recommendations.map((r, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.5)", padding: 8, borderRadius: 8, marginBottom: 4 }}>
                  • {r}
                </div>
              ))}
            </div>

            <p style={{ marginTop: 20, fontStyle: "italic", fontSize: 14, color: "#4B5563" }}>
              ⚠️ {result.medicalnote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= REUSABLE ================= */
const Section = ({ title, children }) => (
  <div style={{
      background: "#fff",
      padding: 24,
      borderRadius: 20,
      marginBottom: 24,
      boxShadow: "0 8px 32px rgba(0,0,0,0.05)",
    }}>
    <h3 style={{ marginTop: 0, marginBottom: 20, color: "#1F2937" }}>{title}</h3>
    {children}
  </div>
);

const Grid = ({ cols, children }) => (
  <div style={{
      display: "grid",
      gridTemplateColumns: `repeat(${cols},1fr)`,
      gap: 16,
    }}>
    {children}
  </div>
);

function InputField({ label, value, onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{ fontSize: 14, fontWeight: 600, color: "#4B5563" }}>{label}</label>
      <input
        type="number"
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 10,
          border: "2px solid #E5E7EB",
          fontSize: 16,
          outline: "none",
          transition: "border-color 0.2s"
        }}
        onFocus={(e) => e.target.style.borderColor = "#8B5CF6"}
        onBlur={(e) => e.target.style.borderColor = "#E5E7EB"}
      />
    </div>
  );
}