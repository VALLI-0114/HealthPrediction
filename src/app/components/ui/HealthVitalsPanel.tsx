import { useState, useEffect } from 'react';
import { Activity, AlertCircle, TrendingDown, TrendingUp } from 'lucide-react';

interface HealthVitalsPanelProps {
  onVitalsChange?: (vitals: {
    bmi: number;
    bmiCategory: string;
    hb: number;
    anaemiaLevel: string;
    isAtRisk: boolean;
  }) => void;
  isDark?: boolean;
}

export function HealthVitalsPanel({ onVitalsChange, isDark = false }: HealthVitalsPanelProps) {
  const [height, setHeight] = useState<string>('155');
  const [weight, setWeight] = useState<string>('45');
  const [hb, setHb] = useState<string>('11.5');
  const [bmi, setBmi] = useState<number>(0);
  const [bmiCategory, setBmiCategory] = useState<string>('');
  const [anaemiaLevel, setAnaemiaLevel] = useState<string>('');

  useEffect(() => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    const hemoglobin = parseFloat(hb);

    if (h > 0 && w > 0) {
      const heightInMeters = h / 100;
      const calculatedBmi = w / (heightInMeters * heightInMeters);
      setBmi(parseFloat(calculatedBmi.toFixed(1)));

      // BMI categories
      let calculatedBmiCategory = '';
      if (calculatedBmi < 18.5) {
        calculatedBmiCategory = 'Underweight';
      } else if (calculatedBmi >= 18.5 && calculatedBmi < 25) {
        calculatedBmiCategory = 'Normal';
      } else if (calculatedBmi >= 25 && calculatedBmi < 30) {
        calculatedBmiCategory = 'Overweight';
      } else {
        calculatedBmiCategory = 'Obese';
      }
      setBmiCategory(calculatedBmiCategory);

      // Anaemia classification (WHO standards for adolescent girls)
      let calculatedAnaemiaLevel = '';
      if (hemoglobin >= 12) {
        calculatedAnaemiaLevel = 'Normal';
      } else if (hemoglobin >= 11 && hemoglobin < 12) {
        calculatedAnaemiaLevel = 'Mild Anaemia';
      } else if (hemoglobin >= 8 && hemoglobin < 11) {
        calculatedAnaemiaLevel = 'Moderate Anaemia';
      } else if (hemoglobin < 8) {
        calculatedAnaemiaLevel = 'Severe Anaemia';
      }
      setAnaemiaLevel(calculatedAnaemiaLevel);

      // Notify parent component
      if (onVitalsChange) {
        const isAtRisk = calculatedBmi < 18.5 || hemoglobin < 11;
        onVitalsChange({
          bmi: calculatedBmi,
          bmiCategory: calculatedBmiCategory,
          hb: hemoglobin,
          anaemiaLevel: calculatedAnaemiaLevel,
          isAtRisk,
        });
      }
    }
  }, [height, weight, hb, onVitalsChange]);

  const getBmiColor = () => {
    if (bmi < 18.5) return 'text-red-600';
    if (bmi >= 18.5 && bmi < 25) return 'text-green-600';
    if (bmi >= 25 && bmi < 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAnaemiaColor = () => {
    if (anaemiaLevel === 'Normal') return 'text-green-600';
    if (anaemiaLevel === 'Mild Anaemia') return 'text-yellow-600';
    return 'text-red-600';
  };

  const showWarning = bmi < 18.5 || parseFloat(hb) < 11;

  return (
    <div className={`rounded-xl shadow-lg p-6 transition-all ${
      isDark 
        ? 'bg-gray-800 border border-purple-500/30' 
        : 'bg-white border border-purple-200'
    }`}>
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-6 h-6 text-purple-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Health Vitals Panel</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
            placeholder="Enter height"
          />
        </div>
        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
            placeholder="Enter weight"
          />
        </div>
        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Hemoglobin (g/dL)</label>
          <input
            type="number"
            step="0.1"
            value={hb}
            onChange={(e) => setHb(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
            placeholder="Enter Hb level"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className={`p-4 rounded-lg ${
          isDark ? 'bg-purple-900/30 border border-purple-500/30' : 'bg-purple-50 border border-purple-200'
        }`}>
          <p className={`mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>BMI (Body Mass Index)</p>
          <p className={`text-3xl ${getBmiColor()}`}>{bmi.toFixed(1)}</p>
          <p className={`text-sm ${getBmiColor()}`}>{bmiCategory}</p>
        </div>
        <div className={`p-4 rounded-lg ${
          isDark ? 'bg-purple-900/30 border border-purple-500/30' : 'bg-purple-50 border border-purple-200'
        }`}>
          <p className={`mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Anaemia Status</p>
          <p className={`text-3xl ${getAnaemiaColor()}`}>{parseFloat(hb).toFixed(1)} g/dL</p>
          <p className={`text-sm ${getAnaemiaColor()}`}>{anaemiaLevel}</p>
        </div>
      </div>

      {showWarning && (
        <div className={`border rounded-lg p-4 flex items-start gap-3 ${
          isDark ? 'bg-red-900/30 border-red-500/50' : 'bg-red-50 border-red-300'
        }`}>
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className={`${isDark ? 'text-red-300' : 'text-red-800'}`}>
              <strong>⚠️ Health Alert:</strong> Your health parameters indicate potential risk.
            </p>
            <p className={`text-sm mt-1 ${isDark ? 'text-red-400' : 'text-red-700'}`}>
              <strong>Consult doctor immediately</strong> for proper diagnosis and treatment.
            </p>
          </div>
        </div>
      )}

      {!showWarning && (
        <div className={`border rounded-lg p-4 flex items-start gap-3 ${
          isDark ? 'bg-green-900/30 border-green-500/50' : 'bg-green-50 border-green-300'
        }`}>
          <Activity className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <p className={`${isDark ? 'text-green-300' : 'text-green-800'}`}>
              <strong>✓ Good Health:</strong> Your vitals are within healthy range. Continue maintaining a healthy lifestyle.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}