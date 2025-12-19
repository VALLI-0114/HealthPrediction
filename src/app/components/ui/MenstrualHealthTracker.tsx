import { useState, useEffect } from 'react';
import { Calendar, AlertCircle, CheckCircle } from 'lucide-react';
import { addDays, format } from 'date-fns';

interface MenstrualHealthTrackerProps {
  onCycleChange?: (irregular: boolean) => void;
  isDark?: boolean;
}

export function MenstrualHealthTracker({ onCycleChange, isDark = false }: MenstrualHealthTrackerProps) {
  const [cycleLength, setCycleLength] = useState<string>('28');
  const [lastPeriodDate, setLastPeriodDate] = useState<string>(
    format(new Date(2024, 11, 1), 'yyyy-MM-dd')
  );
  const [missedPeriods, setMissedPeriods] = useState<number>(0);
  const [isRegular, setIsRegular] = useState<boolean>(true);
  const [nextCycleDate, setNextCycleDate] = useState<string>('');

  useEffect(() => {
    const length = parseInt(cycleLength);
    
    const regular = length >= 21 && length <= 35 && missedPeriods === 0;
    setIsRegular(regular);

    if (lastPeriodDate && length > 0) {
      const lastDate = new Date(lastPeriodDate);
      const nextDate = addDays(lastDate, length);
      setNextCycleDate(format(nextDate, 'dd MMM yyyy'));
    }

    if (onCycleChange) {
      onCycleChange(!regular);
    }
  }, [cycleLength, lastPeriodDate, missedPeriods, onCycleChange]);

  const pcodSuspicion = !isRegular || missedPeriods > 0;

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-6 h-6 text-pink-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Menstrual Health Tracker</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Last Period Date</label>
          <input
            type="date"
            value={lastPeriodDate}
            onChange={(e) => setLastPeriodDate(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        </div>
        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Average Cycle Length (days)</label>
          <input
            type="number"
            value={cycleLength}
            onChange={(e) => setCycleLength(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            }`}
            placeholder="28"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Missed Periods (last 3 months)</label>
        <select
          value={missedPeriods}
          onChange={(e) => setMissedPeriods(parseInt(e.target.value))}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all ${
            isDark 
              ? 'bg-gray-700 border-gray-600 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value={0}>None</option>
          <option value={1}>1 period</option>
          <option value={2}>2 periods</option>
          <option value={3}>3 periods</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className={`p-4 rounded-lg ${
          isDark ? 'bg-pink-900/30 border border-pink-500/30' : 'bg-pink-50 border border-pink-200'
        }`}>
          <p className={`mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Cycle Status</p>
          <div className="flex items-center gap-2">
            {isRegular ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-green-500">Regular</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-red-500" />
                <span className="text-red-500">Irregular</span>
              </>
            )}
          </div>
        </div>
        <div className={`p-4 rounded-lg ${
          isDark ? 'bg-pink-900/30 border border-pink-500/30' : 'bg-pink-50 border border-pink-200'
        }`}>
          <p className={`mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Predicted Next Cycle</p>
          <p className={`${isDark ? 'text-pink-300' : 'text-pink-800'}`}>{nextCycleDate || 'N/A'}</p>
        </div>
      </div>

      {pcodSuspicion && (
        <div className={`border rounded-lg p-4 flex items-start gap-3 ${
          isDark ? 'bg-yellow-900/30 border-yellow-500/50' : 'bg-yellow-50 border-yellow-300'
        }`}>
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className={`${isDark ? 'text-yellow-300' : 'text-yellow-800'}`}>
              <strong>PCOD Suspicion Flag:</strong> Irregular menstrual patterns detected.
            </p>
            <p className={`text-sm mt-1 ${isDark ? 'text-yellow-400' : 'text-yellow-700'}`}>
              Irregular cycles may indicate hormonal imbalance. Consider PCOD screening and consult a gynecologist.
            </p>
          </div>
        </div>
      )}

      {!pcodSuspicion && (
        <div className={`border rounded-lg p-4 flex items-start gap-3 ${
          isDark ? 'bg-green-900/30 border-green-500/50' : 'bg-green-50 border-green-300'
        }`}>
          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
          <p className={`${isDark ? 'text-green-300' : 'text-green-800'}`}>
            <strong>✓ Regular Cycle:</strong> Your menstrual cycle appears regular and healthy.
          </p>
        </div>
      )}
    </div>
  );
}
