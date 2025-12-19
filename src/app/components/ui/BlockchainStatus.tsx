import { Shield, Lock, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

export function BlockchainStatus() {
  const [consentGranted, setConsentGranted] = useState(true);

  // Mock blockchain hash
  const mockHash = 'a3f7c89b2e1d...4f8a6c2b9e1d';
  const timestamp = new Date().toLocaleString();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-6 h-6 text-teal-600" />
        <h2 className="text-blue-900">Blockchain Health Record Status</h2>
      </div>

      <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 mb-4">
        <div className="flex items-center gap-3 mb-3">
          <CheckCircle className="w-6 h-6 text-teal-600" />
          <div>
            <p className="text-teal-900">
              <strong>✓ Health Record Secured</strong>
            </p>
            <p className="text-teal-700 text-sm">
              Your health data is encrypted and stored on blockchain
            </p>
          </div>
        </div>

        <div className="bg-white rounded-md p-3 border border-teal-300">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-4 h-4 text-teal-600" />
            <span className="text-gray-700 text-sm">Blockchain Hash:</span>
          </div>
          <p className="font-mono text-xs text-gray-800 break-all">{mockHash}</p>
          <p className="text-xs text-gray-500 mt-1">Last updated: {timestamp}</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-700">Data Consent Status</span>
          {consentGranted ? (
            <span className="flex items-center gap-1 text-green-600">
              <CheckCircle className="w-4 h-4" />
              Granted
            </span>
          ) : (
            <span className="flex items-center gap-1 text-red-600">
              <XCircle className="w-4 h-4" />
              Revoked
            </span>
          )}
        </div>

        <button
          onClick={() => setConsentGranted(!consentGranted)}
          className={`w-full py-2 px-4 rounded-md transition-colors ${
            consentGranted
              ? 'bg-red-100 text-red-700 hover:bg-red-200'
              : 'bg-green-100 text-green-700 hover:bg-green-200'
          }`}
        >
          {consentGranted ? 'Revoke Consent' : 'Grant Consent'}
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-900 mb-2">🔒 Transparency & Trust</h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>Only encrypted hash stored on blockchain (no raw personal data)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>Data access controlled by your consent</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>Tamper-proof audit trail for research integrity</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span>Compliant with data privacy regulations</span>
          </li>
        </ul>
      </div>

      <div className="mt-4 text-xs text-gray-500 text-center">
        <p>Government of Andhra Pradesh Health Initiative</p>
        <p>Secure. Private. Transparent.</p>
      </div>
    </div>
  );
}
