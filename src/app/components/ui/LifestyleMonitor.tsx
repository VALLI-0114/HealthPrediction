import { useState } from 'react';
import { Activity, Heart, Frown } from 'lucide-react';

interface LifestyleMonitorProps {
  isDark?: boolean;
}

export function LifestyleMonitor({ isDark = false }: LifestyleMonitorProps) {
  const [yogaFrequency, setYogaFrequency] = useState<string>('sometimes');
  const [exerciseStatus, setExerciseStatus] = useState<string>('moderate');
  const [dailySteps, setDailySteps] = useState<string>('5000');
  const [mentalHealth, setMentalHealth] = useState<string>('stable');
  const [extracurricular, setExtracurricular] = useState<string>('active');

  const getActivityScore = () => {
    let score = 0;
    if (yogaFrequency === 'daily') score += 25;
    else if (yogaFrequency === 'weekly') score += 15;
    else if (yogaFrequency === 'sometimes') score += 5;

    if (exerciseStatus === 'active') score += 25;
    else if (exerciseStatus === 'moderate') score += 15;

    const steps = parseInt(dailySteps);
    if (steps >= 10000) score += 25;
    else if (steps >= 5000) score += 15;
    else score += 5;

    if (extracurricular === 'active') score += 25;
    else if (extracurricular === 'moderate') score += 15;

    return score;
  };

  const activityScore = getActivityScore();
  const inputClass = `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${
    isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
  }`;

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-6 h-6 text-green-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Lifestyle & Activity Monitor</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Yoga Practice</label>
          <select value={yogaFrequency} onChange={(e) => setYogaFrequency(e.target.value)} className={inputClass}>
            <option value="daily">Daily</option>
            <option value="weekly">3-4 times/week</option>
            <option value="sometimes">Sometimes</option>
            <option value="never">Never</option>
          </select>
        </div>

        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Physical Exercise</label>
          <select value={exerciseStatus} onChange={(e) => setExerciseStatus(e.target.value)} className={inputClass}>
            <option value="active">Active (daily exercise)</option>
            <option value="moderate">Moderate (3-4 times/week)</option>
            <option value="dull">Low activity</option>
          </select>
        </div>

        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Daily Steps (avg)</label>
          <input type="number" value={dailySteps} onChange={(e) => setDailySteps(e.target.value)} className={inputClass} placeholder="5000" />
        </div>

        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Mental Health Status</label>
          <select value={mentalHealth} onChange={(e) => setMentalHealth(e.target.value)} className={inputClass}>
            <option value="stable">Stable</option>
            <option value="mild-stress">Mild stress</option>
            <option value="moderate-stress">Moderate stress</option>
            <option value="depression">Depression symptoms</option>
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Extra-curricular Activities</label>
        <select value={extracurricular} onChange={(e) => setExtracurricular(e.target.value)} className={inputClass}>
          <option value="active">Active (sports, arts, clubs)</option>
          <option value="moderate">Moderate participation</option>
          <option value="low">Low participation</option>
        </select>
      </div>

      <div className={`border rounded-lg p-4 mb-4 ${
        isDark ? 'bg-green-900/30 border-green-500/30' : 'bg-green-50 border-green-200'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Overall Activity Score</span>
          <span className={`text-2xl ${isDark ? 'text-white' : 'text-green-800'}`}>{activityScore}/100</span>
        </div>
        <div className={`w-full rounded-full h-3 ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
          <div
            className={`h-3 rounded-full ${
              activityScore >= 70 ? 'bg-green-500' : activityScore >= 40 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${activityScore}%` }}
          ></div>
        </div>
      </div>

      {mentalHealth === 'depression' || mentalHealth === 'moderate-stress' ? (
        <div className={`border rounded-lg p-4 flex items-start gap-3 ${
          isDark ? 'bg-yellow-900/30 border-yellow-500/50' : 'bg-yellow-50 border-yellow-300'
        }`}>
          <Frown className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className={`${isDark ? 'text-yellow-300' : 'text-yellow-800'}`}>
              <strong>Mental Health Alert:</strong> Stress or depression symptoms detected.
            </p>
            <p className={`text-sm mt-1 ${isDark ? 'text-yellow-400' : 'text-yellow-700'}`}>
              Mental health affects physical health. Consider counseling support and stress management techniques.
            </p>
          </div>
        </div>
      ) : (
        <div className={`border rounded-lg p-4 flex items-start gap-3 ${
          isDark ? 'bg-blue-900/30 border-blue-500/50' : 'bg-blue-50 border-blue-200'
        }`}>
          <Heart className="w-5 h-5 text-blue-600 mt-0.5" />
          <p className={`text-sm ${isDark ? 'text-blue-200' : 'text-blue-800'}`}>
            Regular physical activity and mental wellness are key to preventing anaemia and PCOD.
          </p>
        </div>
      )}
    </div>
  );
}
