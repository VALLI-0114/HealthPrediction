import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, TrendingUp } from 'lucide-react';

interface PopulationAnalyticsProps {
  isDark?: boolean;
}

export function PopulationAnalytics({ isDark = false }: PopulationAnalyticsProps) {
  const anaemiaDistribution = [
    { name: 'Normal', value: 42000, percentage: 42 },
    { name: 'Mild', value: 31000, percentage: 31 },
    { name: 'Moderate', value: 22000, percentage: 22 },
    { name: 'Severe', value: 5000, percentage: 5 },
  ];

  const districtTrends = [
    { month: 'Jan', anaemia: 62, pcod: 28 },
    { month: 'Feb', anaemia: 60, pcod: 29 },
    { month: 'Mar', anaemia: 59, pcod: 30 },
    { month: 'Apr', anaemia: 58, pcod: 31 },
    { month: 'May', anaemia: 56, pcod: 32 },
    { month: 'Jun', anaemia: 55, pcod: 32 },
  ];

  const ageGroupData = [
    { age: '13-14', anaemia: 65, pcod: 18 },
    { age: '15-16', anaemia: 58, pcod: 28 },
    { age: '17-18', anaemia: 54, pcod: 35 },
    { age: '19+', anaemia: 52, pcod: 38 },
  ];

  const COLORS = ['#4CAF50', '#FFC107', '#FF9800', '#F44336'];

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Users className="w-6 h-6 text-indigo-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Population-Level Analytics & Research Mode</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className={`p-5 rounded-xl ${isDark ? 'bg-indigo-900/30 border border-indigo-500/30' : 'bg-indigo-50 border border-indigo-200'}`}>
          <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Profiles</p>
          <p className={`text-3xl ${isDark ? 'text-white' : 'text-indigo-900'}`}>1,00,000</p>
          <p className={`text-sm ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>Adolescent girls (13-19 yrs)</p>
        </div>
        <div className={`p-5 rounded-xl ${isDark ? 'bg-red-900/30 border border-red-500/30' : 'bg-red-50 border border-red-200'}`}>
          <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Anaemia Prevalence</p>
          <p className={`text-3xl ${isDark ? 'text-white' : 'text-red-900'}`}>58%</p>
          <p className={`text-sm ${isDark ? 'text-red-300' : 'text-red-700'}`}>58,000 girls affected</p>
        </div>
        <div className={`p-5 rounded-xl ${isDark ? 'bg-yellow-900/30 border border-yellow-500/30' : 'bg-yellow-50 border border-yellow-200'}`}>
          <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>PCOD Risk</p>
          <p className={`text-3xl ${isDark ? 'text-white' : 'text-yellow-900'}`}>32%</p>
          <p className={`text-sm ${isDark ? 'text-yellow-300' : 'text-yellow-700'}`}>32,000 at risk</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className={`border rounded-lg p-4 ${isDark ? 'border-gray-600 bg-gray-700/20' : 'border-gray-200'}`}>
          <h3 className={`mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Anaemia Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={anaemiaDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name} ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {anaemiaDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={`border rounded-lg p-4 ${isDark ? 'border-gray-600 bg-gray-700/20' : 'border-gray-200'}`}>
          <h3 className={`mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Risk by Age Group</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ageGroupData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#444' : '#ccc'} />
              <XAxis dataKey="age" stroke={isDark ? '#ccc' : '#666'} />
              <YAxis stroke={isDark ? '#ccc' : '#666'} />
              <Tooltip contentStyle={{ backgroundColor: isDark ? '#1f2937' : '#fff', border: `1px solid ${isDark ? '#4b5563' : '#e5e7eb'}` }} />
              <Legend />
              <Bar dataKey="anaemia" fill="#F44336" name="Anaemia %" />
              <Bar dataKey="pcod" fill="#FF9800" name="PCOD %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`border rounded-lg p-4 mb-6 ${isDark ? 'border-gray-600 bg-gray-700/20' : 'border-gray-200'}`}>
        <h3 className={`mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>District-Level Vizianagaram Trends (6 months)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={districtTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#444' : '#ccc'} />
            <XAxis dataKey="month" stroke={isDark ? '#ccc' : '#666'} />
            <YAxis stroke={isDark ? '#ccc' : '#666'} />
            <Tooltip contentStyle={{ backgroundColor: isDark ? '#1f2937' : '#fff', border: `1px solid ${isDark ? '#4b5563' : '#e5e7eb'}` }} />
            <Legend />
            <Line type="monotone" dataKey="anaemia" stroke="#F44336" strokeWidth={2} name="Anaemia Prevalence %" />
            <Line type="monotone" dataKey="pcod" stroke="#FF9800" strokeWidth={2} name="PCOD Risk %" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className={`border rounded-lg p-4 ${isDark ? 'bg-blue-900/30 border-blue-500/50' : 'bg-blue-50 border-blue-200'}`}>
        <div className="flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-blue-500 mt-0.5" />
          <div>
            <h3 className={`mb-2 ${isDark ? 'text-blue-200' : 'text-blue-900'}`}>Key Research Insights</h3>
            <ul className={`space-y-1 text-sm ${isDark ? 'text-blue-200' : 'text-blue-800'}`}>
              <li>• Anaemia prevalence shows declining trend (62% → 55%) with intervention</li>
              <li>• PCOD risk increases with age (18% in 13-14 age group → 38% in 19+ group)</li>
              <li>• Combined anaemia + PCOD risk affects 18,000 girls (requires priority intervention)</li>
              <li>• Early screening and nutrition support show measurable improvement</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
