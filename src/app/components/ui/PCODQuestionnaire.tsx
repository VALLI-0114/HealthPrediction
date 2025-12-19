import { useState, useEffect } from 'react';
import { ClipboardList, AlertTriangle } from 'lucide-react';

interface PCODQuestionnaireProps {
  onSymptomsChange?: (count: number) => void;
  isDark?: boolean;
}

export function PCODQuestionnaire({ onSymptomsChange, isDark = false }: PCODQuestionnaireProps) {
  const [symptoms, setSymptoms] = useState({
    irregularPeriods: false,
    acne: false,
    excessHair: false,
    weightGain: false,
    moodSwings: false,
  });

  const symptomCount = Object.values(symptoms).filter(Boolean).length;

  useEffect(() => {
    if (onSymptomsChange) {
      onSymptomsChange(symptomCount);
    }
  }, [symptomCount, onSymptomsChange]);

  const toggleSymptom = (key: keyof typeof symptoms) => {
    setSymptoms((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getLikelihoodLabel = () => {
    if (symptomCount === 0) return 'No symptoms';
    if (symptomCount === 1) return 'Low likelihood';
    if (symptomCount === 2) return 'Possible';
    if (symptomCount >= 3) return 'High likelihood - Consult doctor';
    return '';
  };

  const getLikelihoodColor = () => {
    if (symptomCount === 0) return 'text-green-500';
    if (symptomCount <= 2) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <ClipboardList className="w-6 h-6 text-indigo-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>PCOD Questionnaire Module</h2>
      </div>

      <p className={`mb-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        Select symptoms you have experienced in the past 3 months:
      </p>

      <div className="space-y-3 mb-6">
        {[
          { key: 'irregularPeriods', label: 'Irregular periods (cycle < 21 or > 35 days)' },
          { key: 'acne', label: 'Persistent acne or oily skin' },
          { key: 'excessHair', label: 'Excess hair growth (face, chest, back)' },
          { key: 'weightGain', label: 'Unexplained weight gain' },
          { key: 'moodSwings', label: 'Frequent mood swings or anxiety' },
        ].map((item) => (
          <label
            key={item.key}
            className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
              isDark 
                ? 'border-gray-600 hover:bg-gray-700' 
                : 'border-gray-200 hover:bg-purple-50'
            }`}
          >
            <input
              type="checkbox"
              checked={symptoms[item.key as keyof typeof symptoms]}
              onChange={() => toggleSymptom(item.key as keyof typeof symptoms)}
              className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
            />
            <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{item.label}</span>
          </label>
        ))}
      </div>

      <div className={`border rounded-lg p-4 ${
        isDark ? 'bg-indigo-900/30 border-indigo-500/30' : 'bg-indigo-50 border-indigo-200'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Symptoms Detected:</span>
          <span className={`text-2xl ${isDark ? 'text-white' : 'text-indigo-900'}`}>{symptomCount}/5</span>
        </div>
        <p className={`${getLikelihoodColor()}`}>
          <strong>PCOD Likelihood:</strong> {getLikelihoodLabel()}
        </p>
      </div>

      {symptomCount >= 3 && (
        <div className={`mt-4 border rounded-lg p-4 flex items-start gap-3 ${
          isDark ? 'bg-red-900/30 border-red-500/50' : 'bg-red-50 border-red-300'
        }`}>
          <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className={`${isDark ? 'text-red-300' : 'text-red-800'}`}>
              <strong>Multiple PCOD symptoms detected.</strong>
            </p>
            <p className={`text-sm mt-1 ${isDark ? 'text-red-400' : 'text-red-700'}`}>
              We recommend consulting a gynecologist for proper diagnosis and ultrasound examination.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
