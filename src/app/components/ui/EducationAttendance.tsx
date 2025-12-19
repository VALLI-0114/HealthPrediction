import { useState } from 'react';
import { GraduationCap, AlertTriangle } from 'lucide-react';

interface EducationAttendanceProps {
  isDark?: boolean;
}

export function EducationAttendance({ isDark = false }: EducationAttendanceProps) {
  const [attendance, setAttendance] = useState<string>('85');
  const [academicPerformance, setAcademicPerformance] = useState<string>('good');

  const attendancePercent = parseFloat(attendance);
  const lowAttendance = attendancePercent < 75;
  const poorPerformance = academicPerformance === 'poor' || academicPerformance === 'declining';

  const getAttendanceColor = () => {
    if (attendancePercent >= 85) return 'text-green-500';
    if (attendancePercent >= 75) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getPerformanceColor = () => {
    if (academicPerformance === 'excellent' || academicPerformance === 'good') return 'text-green-500';
    if (academicPerformance === 'average') return 'text-yellow-500';
    return 'text-red-500';
  };

  const inputClass = `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
    isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
  }`;

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <GraduationCap className="w-6 h-6 text-blue-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Education & Attendance Linkage</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>School Attendance (%)</label>
          <input
            type="number"
            value={attendance}
            onChange={(e) => setAttendance(e.target.value)}
            className={inputClass}
            placeholder="85"
            min="0"
            max="100"
          />
        </div>

        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Academic Performance</label>
          <select value={academicPerformance} onChange={(e) => setAcademicPerformance(e.target.value)} className={inputClass}>
            <option value="excellent">Excellent</option>
            <option value="good">Good</option>
            <option value="average">Average</option>
            <option value="declining">Declining</option>
            <option value="poor">Poor</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className={`p-4 rounded-lg ${
          isDark ? 'bg-blue-900/30 border border-blue-500/30' : 'bg-blue-50 border border-blue-200'
        }`}>
          <p className={`mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Attendance Status</p>
          <p className={`text-3xl ${getAttendanceColor()}`}>{attendancePercent.toFixed(0)}%</p>
          <p className={`text-sm ${getAttendanceColor()}`}>
            {attendancePercent >= 85 ? 'Excellent' : attendancePercent >= 75 ? 'Good' : 'Low'}
          </p>
        </div>

        <div className={`p-4 rounded-lg ${
          isDark ? 'bg-blue-900/30 border border-blue-500/30' : 'bg-blue-50 border border-blue-200'
        }`}>
          <p className={`mb-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Academic Status</p>
          <p className={`${getPerformanceColor()} capitalize`}>{academicPerformance}</p>
        </div>
      </div>

      {(lowAttendance || poorPerformance) && (
        <div className={`border rounded-lg p-4 flex items-start gap-3 ${
          isDark ? 'bg-yellow-900/30 border-yellow-500/50' : 'bg-yellow-50 border-yellow-300'
        }`}>
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className={`${isDark ? 'text-yellow-300' : 'text-yellow-800'}`}>
              <strong>Alert:</strong> Poor academic performance or low attendance detected.
            </p>
            <p className={`text-sm mt-2 ${isDark ? 'text-yellow-400' : 'text-yellow-700'}`}>
              <strong>Insight:</strong> Health condition may impact academic performance. Studies show anaemia and PCOD
              symptoms (fatigue, pain, mood changes) can affect concentration and school attendance.
            </p>
            <p className={`text-sm mt-1 ${isDark ? 'text-yellow-400' : 'text-yellow-700'}`}>
              Recommendation: Address health issues to improve educational outcomes.
            </p>
          </div>
        </div>
      )}

      {!lowAttendance && !poorPerformance && (
        <div className={`border rounded-lg p-4 ${
          isDark ? 'bg-green-900/30 border-green-500/50' : 'bg-green-50 border-green-300'
        }`}>
          <p className={`${isDark ? 'text-green-300' : 'text-green-800'}`}>
            <strong>✓ Good Progress:</strong> Attendance and academic performance are satisfactory. Continue maintaining
            good health and study habits.
          </p>
        </div>
      )}
    </div>
  );
}
