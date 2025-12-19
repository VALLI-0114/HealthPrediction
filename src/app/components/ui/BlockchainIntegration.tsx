import { Shield, Lock, CheckCircle, XCircle, Database, Key, FileCheck, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface BlockchainIntegrationProps {
  isDark: boolean;
}

export function BlockchainIntegration({ isDark }: BlockchainIntegrationProps) {
  const [consentGranted, setConsentGranted] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState<string | null>(null);

  // Mock blockchain data
  const mockHash = 'a3f7c89b2e1d4f8a6c2b9e1d3f5a7c8b4e6d2f9a1c3e5b7d9f2a4c6e8b1d3f5a';
  const timestamp = new Date().toLocaleString();

  const healthRecords = [
    {
      id: '1',
      type: 'Health Vitals',
      date: '2024-12-15',
      hash: 'b4c8d2e6f1a3c5e7...',
      status: 'Verified',
    },
    {
      id: '2',
      type: 'PCOD Assessment',
      date: '2024-12-10',
      hash: 'e7f9a2c4d6e8b1f3...',
      status: 'Verified',
    },
    {
      id: '3',
      type: 'Lab Results',
      date: '2024-12-05',
      hash: 'c5d7e9f1a3b5c7d9...',
      status: 'Verified',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className={`rounded-xl shadow-lg p-6 ${
        isDark 
          ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-purple-500/30' 
          : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200'
      }`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className={`text-2xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Blockchain Health Records
            </h2>
            <p className={`text-sm ${isDark ? 'text-purple-300' : 'text-purple-600'}`}>
              Secure, Transparent & Tamper-Proof Data Storage
            </p>
          </div>
        </div>

        <div className={`p-4 rounded-lg ${
          isDark ? 'bg-gray-700/50' : 'bg-white/70'
        }`}>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
            <div>
              <p className={`${isDark ? 'text-white' : 'text-gray-900'}`}>
                <strong>Your Health Data is Secured on Blockchain</strong>
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'} mt-1`}>
                All your medical records are encrypted and stored with cryptographic security. Only you control access to your data.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Blockchain Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`p-5 rounded-xl shadow-md ${
          isDark 
            ? 'bg-gray-800 border border-purple-500/20' 
            : 'bg-white border border-purple-200'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <Database className="w-5 h-5 text-purple-500" />
            <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Total Records
            </span>
          </div>
          <p className={`text-3xl ${isDark ? 'text-white' : 'text-gray-900'}`}>247</p>
          <p className={`text-xs ${isDark ? 'text-green-400' : 'text-green-600'} mt-1`}>
            All Verified ✓
          </p>
        </div>

        <div className={`p-5 rounded-xl shadow-md ${
          isDark 
            ? 'bg-gray-800 border border-purple-500/20' 
            : 'bg-white border border-purple-200'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <Lock className="w-5 h-5 text-pink-500" />
            <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Encryption
            </span>
          </div>
          <p className={`text-3xl ${isDark ? 'text-white' : 'text-gray-900'}`}>AES-256</p>
          <p className={`text-xs ${isDark ? 'text-pink-400' : 'text-pink-600'} mt-1`}>
            Military Grade
          </p>
        </div>

        <div className={`p-5 rounded-xl shadow-md ${
          isDark 
            ? 'bg-gray-800 border border-purple-500/20' 
            : 'bg-white border border-purple-200'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <Key className="w-5 h-5 text-teal-500" />
            <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Access Control
            </span>
          </div>
          <p className={`text-3xl ${isDark ? 'text-white' : 'text-gray-900'}`}>You</p>
          <p className={`text-xs ${isDark ? 'text-teal-400' : 'text-teal-600'} mt-1`}>
            Full Control
          </p>
        </div>
      </div>

      {/* Blockchain Hash Display */}
      <div className={`rounded-xl shadow-md p-6 ${
        isDark 
          ? 'bg-gray-800 border border-teal-500/30' 
          : 'bg-white border border-teal-200'
      }`}>
        <div className="flex items-center gap-2 mb-4">
          <FileCheck className="w-6 h-6 text-teal-500" />
          <h3 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>
            Latest Blockchain Transaction
          </h3>
        </div>

        <div className={`p-4 rounded-lg ${
          isDark ? 'bg-gray-900/50' : 'bg-teal-50'
        }`}>
          <div className="mb-3">
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
              Transaction Hash:
            </p>
            <p className={`font-mono text-xs break-all ${
              isDark ? 'text-teal-400' : 'text-teal-700'
            }`}>
              {mockHash}
            </p>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Timestamp: {timestamp}
            </span>
            <span className="flex items-center gap-1 text-green-500">
              <CheckCircle className="w-4 h-4" />
              Confirmed
            </span>
          </div>
        </div>
      </div>

      {/* Recent Health Records */}
      <div className={`rounded-xl shadow-md p-6 ${
        isDark 
          ? 'bg-gray-800 border border-purple-500/30' 
          : 'bg-white border border-purple-200'
      }`}>
        <h3 className={`mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Recent Health Records on Blockchain
        </h3>
        <div className="space-y-3">
          {healthRecords.map((record) => (
            <div
              key={record.id}
              onClick={() => setSelectedRecord(record.id)}
              className={`p-4 rounded-lg cursor-pointer transition-all ${
                isDark 
                  ? 'bg-gray-700/50 hover:bg-gray-700 border border-gray-600' 
                  : 'bg-purple-50 hover:bg-purple-100 border border-purple-200'
              } ${selectedRecord === record.id ? 'ring-2 ring-purple-500' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {record.type}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                    {record.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-mono ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                    {record.hash}
                  </p>
                  <span className="flex items-center gap-1 text-xs text-green-500 mt-1">
                    <CheckCircle className="w-3 h-3" />
                    {record.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Consent Management */}
      <div className={`rounded-xl shadow-md p-6 ${
        isDark 
          ? 'bg-gray-800 border border-pink-500/30' 
          : 'bg-white border border-pink-200'
      }`}>
        <h3 className={`mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Data Consent & Access Control
        </h3>

        <div className={`p-4 rounded-lg mb-4 ${
          consentGranted 
            ? isDark ? 'bg-green-900/30' : 'bg-green-50' 
            : isDark ? 'bg-red-900/30' : 'bg-red-50'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {consentGranted ? (
                <CheckCircle className="w-6 h-6 text-green-500" />
              ) : (
                <XCircle className="w-6 h-6 text-red-500" />
              )}
              <div>
                <p className={`${
                  consentGranted 
                    ? isDark ? 'text-green-400' : 'text-green-700' 
                    : isDark ? 'text-red-400' : 'text-red-700'
                }`}>
                  Consent Status: <strong>{consentGranted ? 'Granted' : 'Revoked'}</strong>
                </p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                  {consentGranted 
                    ? 'Your data can be accessed by authorized healthcare providers' 
                    : 'No one can access your health data'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setConsentGranted(!consentGranted)}
          className={`w-full py-3 px-4 rounded-lg transition-all ${
            consentGranted
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          {consentGranted ? 'Revoke Data Access' : 'Grant Data Access'}
        </button>
      </div>

      {/* Security Features */}
      <div className={`rounded-xl shadow-md p-6 ${
        isDark 
          ? 'bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30' 
          : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200'
      }`}>
        <h3 className={`mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          🔐 Security & Privacy Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800/50' : 'bg-white/70'}`}>
            <p className={`${isDark ? 'text-purple-300' : 'text-purple-700'} mb-2`}>
              ✓ End-to-End Encryption
            </p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Your data is encrypted before storage
            </p>
          </div>
          <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800/50' : 'bg-white/70'}`}>
            <p className={`${isDark ? 'text-purple-300' : 'text-purple-700'} mb-2`}>
              ✓ Tamper-Proof Records
            </p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Blockchain ensures data integrity
            </p>
          </div>
          <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800/50' : 'bg-white/70'}`}>
            <p className={`${isDark ? 'text-purple-300' : 'text-purple-700'} mb-2`}>
              ✓ User-Controlled Access
            </p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              You decide who sees your data
            </p>
          </div>
          <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800/50' : 'bg-white/70'}`}>
            <p className={`${isDark ? 'text-purple-300' : 'text-purple-700'} mb-2`}>
              ✓ Audit Trail
            </p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Complete access history tracking
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
