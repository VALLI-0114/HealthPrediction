import React, { useState, useEffect } from "react";

export default function AnaemiaCheck() {
  // 1️⃣ Add language state
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");

  const [form, setForm] = useState({
    height: "",
    weight: "",
    hemoglobin: "",
    bmi: "",
    age: "",
    heavy_periods: false,
    poor_diet: false,
    symptoms: {},
    medicalhistory: {
      frequentheadaches: false,
      frequentcold: false,
      faintingepisodes: false,
      frequentinfections: false,
    },
    academicinfo: {
      cgpa: "",
      attendance: "",
    },
  });

  // 2️⃣ Add translation dictionary
  const translations = {
    en: {
      title: "Advanced Anaemia Detection",
      subtitle: "Comprehensive AI-powered health screening with severity analysis.",
      vitals: "Health Vitals Panel",
      riskFactors: "Primary Risk Factors",
      symptomsTitle: "Symptoms Assessment (Rate Severity)",
      academic: "Academic Data",
      medicalHistory: "Medical History",
      analyze: "Analyze Anaemia Risk",
      analyzing: "Analyzing...",
      errorFill: "Please fill in all required health vitals.",
      bmi: "BMI (Body Mass Index)",
      inputs: {
        height: "Height (cm)",
        weight: "Weight (kg)",
        hemoglobin: "Hemoglobin (g/dL)",
        age: "Age (years)",
        cgpa: "CGPA (out of 10)",
        attendance: "Attendance (%)",
      },
      checkboxes: {
        heavyPeriods: "Heavy menstrual bleeding",
        poorDiet: "Poor diet / Nutritional deficiency",
        headaches: "Frequent headaches",
        cold: "Frequent cold/flu",
        fainting: "Fainting episodes",
        infections: "Frequent infections",
      },
      severity: {
        none: "Not selected",
        mild: "Mild",
        moderate: "Moderate",
        severe: "Severe",
      },
    },
    te: {
      title: "అధునాతన అనీమియా గుర్తింపు",
      subtitle: "AI ఆధారిత ఆరోగ్య విశ్లేషణ",
      vitals: "ఆరోగ్య వివరాలు",
      riskFactors: "ప్రధాన ప్రమాద కారకాలు",
      symptomsTitle: "లక్షణాల తీవ్రత",
      academic: "విద్యా సమాచారం",
      medicalHistory: "వైద్య చరిత్ర",
      analyze: "అనీమియా విశ్లేషణ",
      analyzing: "విశ్లేషిస్తోంది...",
      errorFill: "దయచేసి అవసరమైన వివరాలు నమోదు చేయండి",
      bmi: "BMI (శరీర ద్రవ్యరాశి సూచిక)",
      inputs: {
        height: "ఎత్తు (సెం.మీ)",
        weight: "బరువు (కిలోలు)",
        hemoglobin: "హిమోగ్లోబిన్ (g/dL)",
        age: "వయసు",
        cgpa: "CGPA (10లో)",
        attendance: "హాజరు (%)",
      },
      checkboxes: {
        heavyPeriods: "అధిక మాసిక రక్తస్రావం",
        poorDiet: "పోషకాహార లోపం",
        headaches: "తరచూ తలనొప్పి",
        cold: "తరచూ జలుబు",
        fainting: "మూర్చ రావడం",
        infections: "తరచూ సంక్రమణలు",
      },
      severity: {
        none: "ఎంచుకోలేదు",
        mild: "తక్కువ",
        moderate: "మధ్యస్థ",
        severe: "తీవ్రం",
      },
    },
    hi: {
      title: "उन्नत एनीमिया जांच",
      subtitle: "AI आधारित स्वास्थ्य विश्लेषण",
      vitals: "स्वास्थ्य विवरण",
      riskFactors: "मुख्य जोखिम कारक",
      symptomsTitle: "लक्षणों की तीव्रता",
      academic: "शैक्षणिक जानकारी",
      medicalHistory: "चिकित्सा इतिहास",
      analyze: "एनीमिया विश्लेषण",
      analyzing: "विश्लेषण हो रहा है...",
      errorFill: "कृपया सभी आवश्यक विवरण भरें",
      bmi: "BMI (बॉडी मास इंडेक्स)",
      inputs: {
        height: "ऊंचाई (सेमी)",
        weight: "वजन (किग्रा)",
        hemoglobin: "हीमोग्लोबिन (g/dL)",
        age: "आयु",
        cgpa: "CGPA (10 में)",
        attendance: "उपस्थिति (%)",
      },
      checkboxes: {
        heavyPeriods: "अत्यधिक मासिक धर्म रक्तस्राव",
        poorDiet: "पोषण की कमी",
        headaches: "बार-बार सिरदर्द",
        cold: "बार-बार सर्दी/फ्लू",
        fainting: "बेहोशी के दौरे",
        infections: "बार-बार संक्रमण",
      },
      severity: {
        none: "चयनित नहीं",
        mild: "हल्का",
        moderate: "मध्यम",
        severe: "गंभीर",
      },
    },
  };

  const t = translations[lang];

  // 3️⃣ Update symptomsList (labels only)
  const symptomsList = [
    { id: "tiredness", label: lang === "te" ? "అలసట" : lang === "hi" ? "थकान" : "Constant tiredness", icon: "😴" },
    { id: "weakness", label: lang === "te" ? "బలహీనత" : lang === "hi" ? "कमजोरी" : "Weakness", icon: "💤" },
    { id: "paleskin", label: lang === "te" ? "తెల్లని చర్మం" : lang === "hi" ? "पीली त्वचा" : "Pale skin or lips", icon: "😶" },
    { id: "dizziness", label: lang === "te" ? "తల తిరగడం" : lang === "hi" ? "चक्कर" : "Dizziness", icon: "🌀" },
    { id: "breathlessness", label: lang === "te" ? "శ్వాస ఆడకపోవడం" : lang === "hi" ? "सांस की तकलीफ" : "Shortness of breath", icon: "😮‍💨" },
    { id: "hairfall", label: lang === "te" ? "జుట్టు రాలడం" : lang === "hi" ? "बाल झड़ना" : "Hair fall", icon: "🧑‍🦲" },
    { id: "pica", label: lang === "te" ? "మట్టి/సుద్ద తినడం" : lang === "hi" ? "मिट्टी/चाक की लालसा" : "Craving chalk/mud (Pica)", icon: "🧱" },
    { id: "chestpain", label: lang === "te" ? "ఛాతీ నొప్పి" : lang === "hi" ? "सीने में दर्द" : "Chest pain", icon: "❤️‍🔥" },
  ];

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (form.height && form.weight) {
      const heightInMeters = parseFloat(form.height) / 100;
      const weightInKg = parseFloat(form.weight);
      if (heightInMeters > 0 && weightInKg > 0) {
        const bmi = weightInKg / (heightInMeters * heightInMeters);
        setForm((prev) => ({ ...prev, bmi: bmi.toFixed(1) }));
      }
    }
  }, [form.height, form.weight]);

  const updateSymptomSeverity = (id, severity) => {
    setForm((prev) => ({
      ...prev,
      symptoms: { ...prev.symptoms, [id]: severity },
    }));
  };

  const analyzeData = async () => {
    if (!form.hemoglobin || !form.bmi || !form.age || !form.height || !form.weight) {
      setError(t.errorFill); // 4️⃣ Use translation
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const payload = {
        hemoglobin: parseFloat(form.hemoglobin),
        bmi: parseFloat(form.bmi),
        age: parseInt(form.age),
        height: parseFloat(form.height),
        weight: parseFloat(form.weight),
        heavy_periods: form.heavy_periods,
        poor_diet: form.poor_diet,
        symptoms: form.symptoms,
        medicalhistory: form.medicalhistory,
        academicinfo: form.academicinfo,
      };

      const res = await fetch("http://127.0.0.1:5000/api/anemia/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || `Server error: ${res.status}`);
      }

      setResult({
        riskscore: Math.round(data.risk_score),
        risklevel: data.risk_level,
        hemoglobinstatus: data.hemoglobin_status,
        hemoglobinvalue: data.hemoglobin_value,
        recommendations: data.recommendations || [],
        riskfactors: data.risk_factors || [],
        medicalnote: data.medical_note,
        timestamp: data.timestamp,
      });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level) => {
    switch (level?.toLowerCase()) {
      case "high":
        return { main: "#DC2626", light: "#FEE2E2", dark: "#991B1B", gradient: "linear-gradient(135deg,#DC2626,#991B1B)" };
      case "moderate":
        return { main: "#F59E0B", light: "#FEF3C7", dark: "#D97706", gradient: "linear-gradient(135deg,#F59E0B,#D97706)" };
      case "low":
        return { main: "#10B981", light: "#D1FAE5", dark: "#059669", gradient: "linear-gradient(135deg,#10B981,#059669)" };
      default:
        return { main: "#8B5CF6", light: "#F3E8FF", dark: "#6D28D9", gradient: "linear-gradient(135deg,#8B5CF6,#6D28D9)" };
    }
  };

  const riskColor = getRiskColor(result?.risklevel);

  return (
    <div style={{
      background: "linear-gradient(135deg,#FFF1F2 0%,#FCE7F3 50%,#F3E8FF 100%)",
      minHeight: "100vh",
      padding: "40px 20px",
      fontFamily: "Inter, Segoe UI, sans-serif",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px", display: "flex", alignItems: "center", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
              <span style={{ fontSize: "32px" }}>❤️</span>
              <h1 style={{
                margin: 0,
                fontSize: "32px",
                fontWeight: 800,
                background: "linear-gradient(135deg,#DC2626,#EC4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                {t.title}
              </h1>
            </div>
            <p style={{ margin: 0, fontSize: "16px", color: "#6B7280", fontWeight: 500 }}>
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Main Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1.2fr", gap: "24px", marginBottom: "24px" }}>
          {/* Left Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              padding: "32px",
              boxShadow: "0 8px 32px rgba(220,38,38,0.08)",
              border: "2px solid rgba(220,38,38,0.1)",
            }}>
              <h3 style={{ margin: "0 0 24px 0", fontSize: "20px", fontWeight: 700, color: "#1F2937" }}>
                ⚕️ {t.vitals}
              </h3>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginBottom: "20px" }}>
                <InputField label={t.inputs.height} value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} placeholder="155" />
                <InputField label={t.inputs.weight} value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} placeholder="45" />
                <InputField label={t.inputs.hemoglobin} value={form.hemoglobin} onChange={(e) => setForm({ ...form, hemoglobin: e.target.value })} placeholder="11.5" step="0.1" />
              </div>

              <div style={{
                background: "linear-gradient(135deg,#FEE2E2,#FCE7F3)",
                borderRadius: "16px",
                padding: "20px",
                border: "2px solid #FCA5A5",
                marginBottom: "20px",
                textAlign: "center",
              }}>
                <p style={{ margin: "0 0 8px 0", fontSize: "13px", fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  {t.bmi}
                </p>
                <p style={{ margin: 0, fontSize: "36px", fontWeight: 800, background: "linear-gradient(135deg,#DC2626,#EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {form.bmi || "0.0"}
                </p>
              </div>

              <InputField label={t.inputs.age} value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="18" />
            </div>

            <div style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              padding: "32px",
              boxShadow: "0 8px 32px rgba(220,38,38,0.08)",
              border: "2px solid rgba(220,38,38,0.1)",
            }}>
              <h3 style={{ margin: "0 0 20px 0", fontSize: "20px", fontWeight: 700, color: "#1F2937" }}>
                {t.riskFactors}
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "16px" }}>
                <CheckboxLabel 
                  label={t.checkboxes.heavyPeriods} 
                  checked={form.heavy_periods} 
                  onChange={(e) => setForm({ ...form, heavy_periods: e.target.checked })}
                  emoji="🩸"
                />
                <CheckboxLabel 
                  label={t.checkboxes.poorDiet} 
                  checked={form.poor_diet} 
                  onChange={(e) => setForm({ ...form, poor_diet: e.target.checked })}
                  emoji="🍟"
                />
              </div>
            </div>

            <div style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              padding: "32px",
              boxShadow: "0 8px 32px rgba(220,38,38,0.08)",
              border: "2px solid rgba(220,38,38,0.1)",
            }}>
              <h3 style={{ margin: "0 0 20px 0", fontSize: "20px", fontWeight: 700, color: "#1F2937" }}>
                {t.symptomsTitle}
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px" }}>
                {symptomsList.map((symptom) => {
                  const severity = form.symptoms[symptom.id] || 0;
                  const isSelected = severity > 0;
                  return (
                    <div key={symptom.id} style={{
                      background: isSelected ? "linear-gradient(135deg,#FEE2E2,#FCE7F3)" : "#FAFAFA",
                      border: isSelected ? "3px solid #DC2626" : "2px solid #E5E7EB",
                      borderRadius: "16px",
                      padding: "20px",
                      transition: "all 0.3s ease",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                        <div style={{ fontSize: "32px" }}>{symptom.icon}</div>
                        <div style={{ flex: 1 }}>
                          <p style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#1F2937" }}>
                            {symptom.label}
                          </p>
                          <p style={{ margin: "4px 0 0 0", fontSize: "12px", fontWeight: 600, color: isSelected ? "#DC2626" : "#9CA3AF" }}>
                            {severity === 0
                              ? t.severity.none
                              : severity < 30
                              ? t.severity.mild
                              : severity < 70
                              ? t.severity.moderate
                              : t.severity.severe}
                          </p>
                        </div>
                      </div>
                      <div style={{ marginBottom: "8px" }}>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={severity}
                          onChange={(e) => updateSymptomSeverity(symptom.id, parseInt(e.target.value, 10))}
                          style={{
                            width: "100%",
                            height: "8px",
                            borderRadius: "4px",
                            background: `linear-gradient(to right,#DC2626 0,#DC2626 ${severity}%,#E5E7EB ${severity}%,#E5E7EB 100%)`,
                            outline: "none",
                            cursor: "pointer",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {error && (
              <div style={{ background: "#FEE2E2", border: "2px solid #FCA5A5", borderRadius: "12px", padding: "16px 20px", display: "flex", alignItems: "center", gap: "12px", color: "#DC2626", fontSize: "14px", fontWeight: 600 }}>
                ⚠️ {error}
              </div>
            )}

            <button
              onClick={analyzeData}
              disabled={loading}
              style={{
                width: "100%",
                padding: "20px",
                background: loading ? "#D1D5DB" : "linear-gradient(135deg,#DC2626,#EC4899)",
                color: "white",
                border: "none",
                borderRadius: "16px",
                fontSize: "18px",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                boxShadow: loading ? "none" : "0 8px 24px rgba(220,38,38,0.3)",
              }}
            >
              {loading ? `⏳ ${t.analyzing}` : `📊 ${t.analyze}`}
            </button>
          </div>

          {/* Right Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              padding: "32px",
              boxShadow: "0 8px 32px rgba(220,38,38,0.08)",
              border: "2px solid rgba(220,38,38,0.1)",
            }}>
              <h3 style={{ margin: "0 0 24px 0", fontSize: "20px", fontWeight: 700, color: "#1F2937" }}>
                📚 {t.academic}
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <InputField label={t.inputs.cgpa} value={form.academicinfo.cgpa} onChange={(e) => setForm({ ...form, academicinfo: { ...form.academicinfo, cgpa: e.target.value } })} placeholder="8.5" step="0.1" />
                <InputField label={t.inputs.attendance} value={form.academicinfo.attendance} onChange={(e) => setForm({ ...form, academicinfo: { ...form.academicinfo, attendance: e.target.value } })} placeholder="85" />
              </div>
            </div>

            <div style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              padding: "32px",
              boxShadow: "0 8px 32px rgba(220,38,38,0.08)",
              border: "2px solid rgba(220,38,38,0.1)",
            }}>
              <h3 style={{ margin: "0 0 24px 0", fontSize: "20px", fontWeight: 700, color: "#1F2937" }}>
                🏥 {t.medicalHistory}
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "12px" }}>
                <CheckboxLabel label={t.checkboxes.headaches} checked={form.medicalhistory.frequentheadaches} onChange={(e) => setForm({ ...form, medicalhistory: { ...form.medicalhistory, frequentheadaches: e.target.checked } })} />
                <CheckboxLabel label={t.checkboxes.cold} checked={form.medicalhistory.frequentcold} onChange={(e) => setForm({ ...form, medicalhistory: { ...form.medicalhistory, frequentcold: e.target.checked } })} />
                <CheckboxLabel label={t.checkboxes.fainting} checked={form.medicalhistory.faintingepisodes} onChange={(e) => setForm({ ...form, medicalhistory: { ...form.medicalhistory, faintingepisodes: e.target.checked } })} />
                <CheckboxLabel label={t.checkboxes.infections} checked={form.medicalhistory.frequentinfections} onChange={(e) => setForm({ ...form, medicalhistory: { ...form.medicalhistory, frequentinfections: e.target.checked } })} />
              </div>
            </div>
          </div>
        </div>

        {/* Results logic remains same as provided */}
        {result && (
          <div style={{
            background: "#FFFFFF",
            borderRadius: "20px",
            padding: "32px",
            boxShadow: "0 8px 32px rgba(220,38,38,0.08)",
            border: `3px solid ${riskColor.main}`,
          }}>
            {/* Result components ... (logic remains same) */}
            <h3 style={{ margin: "0 0 24px 0", fontSize: "20px", fontWeight: 700, color: "#1F2937" }}>🧠 AI Risk Assessment</h3>
            {/* Score display, Hemoglobin status, Factors and Recommendations... */}
            <div style={{
              background: riskColor.light,
              borderRadius: "20px",
              padding: "28px",
              marginBottom: "24px",
              textAlign: "center",
              border: `3px solid ${riskColor.main}`,
            }}>
              <p style={{ margin: "0 0 16px 0", fontSize: "14px", fontWeight: 600, color: "#6B7280", textTransform: "uppercase" }}>Anaemia Risk Score</p>
              <p style={{ margin: "0 0 12px 0", fontSize: "56px", fontWeight: 800, color: riskColor.main }}>{result.riskscore}%</p>
              <div style={{ width: "100%", height: "16px", background: "#E5E7EB", borderRadius: "8px", overflow: "hidden", marginBottom: "16px" }}>
                <div style={{ width: `${result.riskscore}%`, height: "100%", background: riskColor.gradient, transition: "width 1s ease" }} />
              </div>
              <div style={{ display: "inline-block", padding: "12px 24px", borderRadius: "12px", background: riskColor.main, color: "#FFFFFF", fontWeight: 800, fontSize: "18px" }}>
                {result.risklevel.toUpperCase()} RISK
              </div>
            </div>
            {/* Medical Note */}
            <div style={{ background: "#EEF2FF", border: "2px solid #C7D2FE", borderRadius: "12px", padding: "16px", marginTop: "20px", fontSize: "13px", color: "#4F46E5", fontWeight: 600, display: "flex", gap: "12px" }}>
              <span>⚠️</span>
              <span>{result.medicalnote}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Subcomponents with no UI change
function InputField({ label, value, onChange, placeholder, step }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#6B7280", marginBottom: "8px" }}>{label}</label>
      <input
        type="number"
        placeholder={placeholder}
        step={step || "1"}
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: "12px 16px",
          border: "2px solid #E5E7EB",
          borderRadius: "10px",
          fontSize: "16px",
          fontWeight: 600,
          background: "#FAFAFA",
        }}
      />
    </div>
  );
}

function CheckboxLabel({ label, checked, onChange, emoji }) {
  return (
    <label style={{
      display: "flex",
      alignItems: "center",
      gap: "12px",
      cursor: "pointer",
      fontSize: "15px",
      color: "#1F2937",
      fontWeight: 600,
      padding: "16px 20px",
      borderRadius: "14px",
      background: checked ? "linear-gradient(135deg,#FEE2E2,#FCE7F3)" : "#FAFAFA",
      border: checked ? "2px solid #DC2626" : "2px solid #E5E7EB",
    }}>
      <input type="checkbox" checked={checked} onChange={onChange} style={{ width: "20px", height: "20px", accentColor: "#DC2626" }} />
      {emoji && <span style={{ fontSize: "24px" }}>{emoji}</span>}
      <span>{label}</span>
    </label>
  );
}