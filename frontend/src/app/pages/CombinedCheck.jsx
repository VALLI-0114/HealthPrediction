import React, { useState, useEffect, useMemo } from "react";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

export default function CombinedCheck() {
  // 1️⃣ Add Language State
  const [lang, setLang] = useState(
    localStorage.getItem("lang") || "en"
  );

  const [form, setForm] = useState({
    age: "",
    height: "",
    weight: "",
    bmi: "",
    hemoglobin: "",
    heavy_periods: false,
    poor_diet: false,
    cycle_regularity: "regular",
    cycle_length: "",
    bleeding_days: "",
    stress_level: "moderate",
    sleep_hours: "",
    exercise_frequency: "2-3",
    symptoms: {},
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 2️⃣ Add Translations Object
  const translations = {
    en: {
      title: "Combined Anaemia + PCOD Check",
      basic: "Basic Health Details",
      symptoms: "Symptoms Severity",
      analyze: "Analyze Combined Risk",
      analyzing: "Analyzing...",
      bmi: "BMI",
      error: "Please fill all required health details",
      inputs: {
        age: "Age",
        height: "Height (cm)",
        weight: "Weight (kg)",
        hemoglobin: "Hemoglobin (g/dL)",
      },
      result: {
        anaemia: "Anaemia",
        pcod: "PCOD",
        risk: "Risk",
      },
    },
    te: {
      title: "అనీమియా + PCOD సంయుక్త పరీక్ష",
      basic: "ఆరోగ్య వివరాలు",
      symptoms: "లక్షణాల తీవ్రత",
      analyze: "సంయుక్త విశ్లేషణ",
      analyzing: "విశ్లేషిస్తోంది...",
      bmi: "BMI",
      error: "అవసరమైన వివరాలు నమోదు చేయండి",
      inputs: {
        age: "వయసు",
        height: "ఎత్తు (సెం.మీ)",
        weight: "బరువు (కిలోలు)",
        hemoglobin: "హిమోగ్లోబిన్ (g/dL)",
      },
      result: {
        anaemia: "అనీమియా",
        pcod: "PCOD",
        risk: "ప్రమాదం",
      },
    },
    hi: {
      title: "संयुक्त एनीमिया + PCOD जांच",
      basic: "स्वास्थ्य विवरण",
      symptoms: "लक्षणों की तीव्रता",
      analyze: "संयुक्त विश्लेषण",
      analyzing: "विश्लेषण हो रहा है...",
      bmi: "BMI",
      error: "कृपया सभी आवश्यक विवरण भरें",
      inputs: {
        age: "आयु",
        height: "ऊंचाई (सेमी)",
        weight: "वजन (किग्रा)",
        hemoglobin: "हीमोग्लोबिन (g/dL)",
      },
      result: {
        anaemia: "एनीमिया",
        pcod: "PCOD",
        risk: "जोखिम",
      },
    },
  };

  const t = translations[lang];

  // 3️⃣ Make Symptom List Multilingual
  const symptomList = [
    { id: "tiredness", label: lang === "te" ? "అలసట 😴" : lang === "hi" ? "थकान 😴" : "Tiredness 😴" },
    { id: "dizziness", label: lang === "te" ? "తలనిర్బంధం 🌀" : lang === "hi" ? "चक्कर 🌀" : "Dizziness 🌀" },
    { id: "hairfall", label: lang === "te" ? "జుట్టు రాలడం 🧑‍🦲" : lang === "hi" ? "बाल झड़ना 🧑‍🦲" : "Hair fall 🧑‍🦲" },
    { id: "irregular_periods", label: lang === "te" ? "అసమాన మాసిక ధర్మం 📅" : lang === "hi" ? "अनियमित पीरियड्स 📅" : "Irregular periods 📅" },
    { id: "acne", label: lang === "te" ? "మొటిమలు 🩹" : lang === "hi" ? "मुंहासे 🩹" : "Acne 🩹" },
    { id: "pelvic_pain", label: lang === "te" ? "తొడ నొప్పి 😫" : lang === "hi" ? "पेल्विक दर्द 😫" : "Pelvic pain 😫" },
  ];

  /* ================= BMI AUTO ================= */
  useEffect(() => {
    if (!form.height || !form.weight) return;
    const bmi =
      form.weight / Math.pow(form.height / 100, 2);
    setForm((p) => ({ ...p, bmi: bmi.toFixed(1) }));
  }, [form.height, form.weight]);

  const updateSymptom = (id, value) =>
    setForm((p) => ({
      ...p,
      symptoms: { ...p.symptoms, [id]: value },
    }));

  /* ================= ANALYZE ================= */
  const analyze = async () => {
    if (!form.age || !form.height || !form.weight || !form.hemoglobin) {
      setError(t.error); // 4️⃣ Translated Error
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        ...form,
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
        bmi: Number(form.bmi),
        hemoglobin: Number(form.hemoglobin),
        cycle_length: Number(form.cycle_length || 0),
        bleeding_days: Number(form.bleeding_days || 0),
        sleep_hours: Number(form.sleep_hours || 0),
      };

      const res = await fetch(`${API_BASE}/api/combined/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");

      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  /* ================= COLORS ================= */
  const color = useMemo(() => {
    if (!result) return "#8B5CF6";
    if (result.final_status.includes("High")) return "#DC2626";
    if (result.final_status.includes("Moderate")) return "#F59E0B";
    return "#10B981";
  }, [result]);

  /* ================= UI ================= */
  return (
    <div style={{
      minHeight: "100vh",
      padding: 40,
      background: "linear-gradient(135deg,#FFF1F2,#FCE7F3,#F3E8FF)",
      fontFamily: "Inter, sans-serif",
    }}>
      <div style={{ maxWidth: 1100, margin: "auto" }}>
        {/* 4️⃣ Page Title */}
        <h1 style={{
          fontSize: 34,
          fontWeight: 800,
          background: "linear-gradient(135deg,#8B5CF6,#EC4899)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          🧬 {t.title}
        </h1>

        {error && <p style={{ color: "#DC2626" }}>⚠️ {error}</p>}

        {/* BASIC DETAILS */}
        <Section title={t.basic}>
          <Grid cols={3}>
            <Input label={t.inputs.age} value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
            <Input label={t.inputs.height} value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} />
            <Input label={t.inputs.weight} value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
          </Grid>

          <Grid cols={2}>
            <Input label={t.inputs.hemoglobin} value={form.hemoglobin} onChange={(e) => setForm({ ...form, hemoglobin: e.target.value })} />
            <div style={{ fontSize: 22, fontWeight: 700 }}>
              {t.bmi}: {form.bmi || "0.0"}
            </div>
          </Grid>
        </Section>

        {/* SYMPTOMS */}
        <Section title={t.symptoms}>
          <Grid cols={2}>
            {symptomList.map((s) => (
              <div key={s.id}>
                <label>{s.label}</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.symptoms[s.id] || 0}
                  onChange={(e) =>
                    updateSymptom(s.id, Number(e.target.value))
                  }
                  style={{ width: "100%" }}
                />
              </div>
            ))}
          </Grid>
        </Section>

        {/* Analyze Button */}
        <button
          onClick={analyze}
          disabled={loading}
          style={{
            width: "100%",
            padding: 18,
            fontSize: 18,
            fontWeight: 700,
            borderRadius: 14,
            border: "none",
            color: "#fff",
            background: loading
              ? "#D1D5DB"
              : "linear-gradient(135deg,#8B5CF6,#EC4899)",
          }}
        >
          {loading ? t.analyzing : `🔍 ${t.analyze}`}
        </button>

        {/* 5️⃣ Result Section */}
        {result && (
          <div style={{
            marginTop: 32,
            padding: 28,
            borderRadius: 20,
            border: `3px solid ${color}`,
            background: "#fff",
          }}>
            <h2 style={{ color }}>{result.final_status}</h2>

            <h3>{t.result.anaemia}</h3>
            <p>{t.result.risk}: {result.anaemia.risk_level} ({result.anaemia.risk_score}%)</p>

            <h3>{t.result.pcod}</h3>
            <p>{t.result.risk}: {result.pcod.risk_level} ({result.pcod.risk_score}%)</p>

            <p style={{ marginTop: 16 }}>
              ⚠️ {result.medical_note}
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
  }}>
    <h3>{title}</h3>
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

const Input = ({ label, value, onChange }) => (
  <div>
    <label>{label}</label>
    <input
      type="number"
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        padding: 12,
        borderRadius: 10,
        border: "2px solid #E5E7EB",
      }}
    />
  </div>
);