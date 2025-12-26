import React from 'react';
import { useState, useEffect } from 'react';
import { 
  Users, Activity, TrendingUp, Database, 
  Shield, BarChart3, Layers, AlertCircle,
  CheckCircle, XCircle, Clock, Filter
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface DashboardStats {
  totalUsers: number;
  anemiaChecks: number;
  pcodChecks: number;
  combinedChecks: number;
  blockchainRecords: number;
  recentActivity: ActivityItem[];
  clusterStats: ClusterStats;
}

interface ActivityItem {
  id: number;
  type: 'anemia' | 'pcod' | 'combined';
  userId: number;
  userName: string;
  result: string;
  timestamp: string;
  verified: boolean;
}

interface ClusterStats {
  anemiaHighRisk: number;
  anemiaMediumRisk: number;
  anemiaLowRisk: number;
  pcodHighRisk: number;
  pcodMediumRisk: number;
  pcodLowRisk: number;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState<'today' | 'week' | 'month' | 'all'>('week');

  useEffect(() => {
    loadDashboardData();
  }, [timeFilter]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch(`http://localhost:5000/api/admin/dashboard?period=${timeFilter}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to load dashboard data');
      }

      const data = await response.json();
      setStats(data);
    } catch (err) {
      console.error('Error loading dashboard:', err);
      setError(err instanceof Error ? err.message : 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-center text-gray-800 font-semibold mb-2">Error</p>
          <p className="text-center text-gray-600">{error}</p>
          <button
            onClick={loadDashboardData}
            className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Women's Health Intelligence System</p>
        </div>

        {/* Time Filter */}
        <div className="mb-6 flex items-center gap-4 bg-white rounded-lg p-4 shadow-md">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Time Period:</span>
          <div className="flex gap-2">
            {(['today', 'week', 'month', 'all'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setTimeFilter(period)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  timeFilter === period
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Users */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8" />
              <span className="text-2xl font-bold">{stats?.totalUsers || 0}</span>
            </div>
            <p className="text-purple-100">Total Users</p>
          </div>

          {/* Anemia Checks */}
          <div className="bg-gradient-to-br from-pink-500 to-pink-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-8 h-8" />
              <span className="text-2xl font-bold">{stats?.anemiaChecks || 0}</span>
            </div>
            <p className="text-pink-100">Anemia Checks</p>
          </div>

          {/* PCOD Checks */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8" />
              <span className="text-2xl font-bold">{stats?.pcodChecks || 0}</span>
            </div>
            <p className="text-blue-100">PCOD Checks</p>
          </div>

          {/* Blockchain Records */}
          <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <Shield className="w-8 h-8" />
              <span className="text-2xl font-bold">{stats?.blockchainRecords || 0}</span>
            </div>
            <p className="text-green-100">Blockchain Records</p>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* ML Clustering */}
          <button
            onClick={() => navigate('/admin/clustering')}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Layers className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">ML Clustering</h3>
            </div>
            <p className="text-gray-600">View risk clusters and patterns</p>
          </button>

          {/* Blockchain Records */}
          <button
            onClick={() => navigate('/admin/blockchain')}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Blockchain</h3>
            </div>
            <p className="text-gray-600">Verify and audit records</p>
          </button>

          {/* Analytics */}
          <button
            onClick={() => navigate('/admin/analytics')}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <BarChart3 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Analytics</h3>
            </div>
            <p className="text-gray-600">View detailed statistics</p>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {stats?.recentActivity && stats.recentActivity.length > 0 ? (
              stats.recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${
                      activity.type === 'anemia' ? 'bg-pink-100' :
                      activity.type === 'pcod' ? 'bg-blue-100' :
                      'bg-purple-100'
                    }`}>
                      {activity.type === 'anemia' ? <Activity className="w-5 h-5 text-pink-600" /> :
                       activity.type === 'pcod' ? <TrendingUp className="w-5 h-5 text-blue-600" /> :
                       <Database className="w-5 h-5 text-purple-600" />}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{activity.userName}</p>
                      <p className="text-sm text-gray-600">
                        {activity.type.toUpperCase()} Check - {activity.result}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {activity.verified ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-yellow-600" />
                    )}
                    <span className="text-sm text-gray-500">
                      {new Date(activity.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No recent activity</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;