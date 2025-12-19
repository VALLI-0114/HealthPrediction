import { Brain, TrendingUp, AlertTriangle, Info } from 'lucide-react';

interface AIRiskPredictionProps {
  bmi: number;
  hb: number;
  irregularCycles: boolean;
  pcodSymptoms: number;
  isDark?: boolean;
}

export function AIRiskPrediction({ bmi, hb, irregularCycles, pcodSymptoms, isDark = false }: AIRiskPredictionProps) {
  // Mock AI prediction logic
  const calculateAnaemiaRisk = () => {
    let risk = 0;
    if (hb < 12) risk += 40;
    if (hb < 11) risk += 30;
    if (hb < 8) risk += 20;
    if (bmi < 18.5) risk += 10;
    return Math.min(risk, 95);
  };

  const calculatePCODRisk = () => {
    let risk = 0;
    if (irregularCycles) risk += 35;
    if (bmi > 25) risk += 20;
    if (bmi < 18.5) risk += 10;
    risk += pcodSymptoms * 8;
    return Math.min(risk, 95);
  };

  const anaemiaRisk = calculateAnaemiaRisk();
  const pcodRisk = calculatePCODRisk();

  const getAnaemiaLabel = () => {
    if (anaemiaRisk < 30) return 'Low Risk';
    if (anaemiaRisk < 60) return 'Moderate Risk';
    return 'High Risk';
  };

  const getPCODLabel = () => {
    if (pcodRisk < 30) return 'Low Risk';
    if (pcodRisk < 60) return 'Moderate Risk';
    return 'High Risk';
  };

  const getAnaemiaColor = () => {
    if (anaemiaRisk < 30) return 'bg-green-500';
    if (anaemiaRisk < 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getPCODColor = () => {
    if (pcodRisk < 30) return 'bg-green-500';
    if (pcodRisk < 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const generateInsights = () => {
    const insights = [];
    if (hb < 11 && irregularCycles) {
      insights.push('Low Hb and irregular cycles increase combined risk');
    }
    if (bmi < 18.5) {
      insights.push('Underweight BMI may indicate nutritional deficiency');
    }
    if (bmi > 25 && irregularCycles) {
      insights.push('Overweight with irregular cycles suggests PCOD screening needed');
    }
    if (pcodSymptoms >= 3) {
      insights.push('Multiple PCOD symptoms detected - consult gynecologist');
    }
    if (anaemiaRisk > 60) {
      insights.push('High anaemia risk - immediate iron supplementation recommended');
    }
    if (insights.length === 0) {
      insights.push('Overall health parameters appear stable');
    }
    return insights;
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-6 h-6 text-purple-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>AI Risk Prediction Summary</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Anaemia Risk */}
        <div className={`border rounded-lg p-4 ${
          isDark ? 'border-gray-600 bg-gray-700/30' : 'border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Anaemia Risk</span>
            <span className={`text-2xl ${isDark ? 'text-white' : 'text-gray-900'}`}>{anaemiaRisk}%</span>
          </div>
          <div className={`w-full rounded-full h-3 mb-2 ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
            <div
              className={`h-3 rounded-full ${getAnaemiaColor()}`}
              style={{ width: `${anaemiaRisk}%` }}
            ></div>
          </div>
          <p className={`text-sm ${anaemiaRisk < 30 ? 'text-green-600' : anaemiaRisk < 60 ? 'text-yellow-600' : 'text-red-600'}`}>
            {getAnaemiaLabel()}
          </p>
        </div>

        {/* PCOD Risk */}
        <div className={`border rounded-lg p-4 ${
          isDark ? 'border-gray-600 bg-gray-700/30' : 'border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>PCOD Risk</span>
            <span className={`text-2xl ${isDark ? 'text-white' : 'text-gray-900'}`}>{pcodRisk}%</span>
          </div>
          <div className={`w-full rounded-full h-3 mb-2 ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
            <div
              className={`h-3 rounded-full ${getPCODColor()}`}
              style={{ width: `${pcodRisk}%` }}
            ></div>
          </div>
          <p className={`text-sm ${pcodRisk < 30 ? 'text-green-600' : pcodRisk < 60 ? 'text-yellow-600' : 'text-red-600'}`}>
            {getPCODLabel()}
          </p>
        </div>
      </div>

      {/* Explainable AI Insights */}
      <div className={`border rounded-lg p-4 ${
        isDark ? 'bg-purple-900/30 border-purple-500/50' : 'bg-purple-50 border-purple-200'
      }`}>
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-5 h-5 text-purple-500" />
          <h3 className={`${isDark ? 'text-purple-200' : 'text-purple-900'}`}>Explainable AI Insights</h3>
        </div>
        <ul className="space-y-2">
          {generateInsights().map((insight, index) => (
            <li key={index} className={`flex items-start gap-2 text-sm ${isDark ? 'text-purple-200' : 'text-purple-800'}`}>
              <span className="text-purple-500 mt-1">•</span>
              <span>{insight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}