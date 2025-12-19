import { MapPin, Phone, Navigation, Stethoscope } from 'lucide-react';

interface HospitalReferralsProps {
  isDark?: boolean;
}

export function HospitalReferrals({ isDark = false }: HospitalReferralsProps) {
  const hospitals = [
    {
      name: 'Government General Hospital, Vizianagaram',
      type: 'Multi-speciality',
      distance: '2.5 km',
      doctors: 'Gynecologist, Physician available',
      emergency: true,
      phone: '+91-8922-xxx-xxx',
    },
    {
      name: 'Rajiv Gandhi Institute of Medical Sciences',
      type: 'Medical College',
      distance: '3.8 km',
      doctors: 'Gynecologist, Endocrinologist',
      emergency: true,
      phone: '+91-8922-xxx-xxx',
    },
    {
      name: 'Community Health Center, Bhogapuram',
      type: 'Primary Healthcare',
      distance: '12 km',
      doctors: 'General Physician, ASHA support',
      emergency: false,
      phone: '+91-8922-xxx-xxx',
    },
    {
      name: 'Women & Child Health Center',
      type: 'Specialized',
      distance: '4.2 km',
      doctors: 'Gynecologist, Nutritionist',
      emergency: false,
      phone: '+91-8922-xxx-xxx',
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-6 h-6 text-red-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Nearby Doctor & Hospital Referrals</h2>
      </div>

      <p className={`mb-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        Healthcare facilities near Vizianagaram for consultation and screening:
      </p>

      <div className="space-y-4 mb-4">
        {hospitals.map((hospital, index) => (
          <div
            key={index}
            className={`border rounded-lg p-4 transition-shadow hover:shadow-lg ${
              isDark ? 'border-gray-600 hover:bg-gray-700/30' : 'border-gray-200'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className={`mb-1 ${isDark ? 'text-white' : 'text-blue-900'}`}>{hospital.name}</h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{hospital.type}</p>
              </div>
              {hospital.emergency && (
                <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded">Emergency</span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3 text-sm">
              <div className={`flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                <Navigation className="w-4 h-4 text-blue-500" />
                <span>{hospital.distance}</span>
              </div>
              <div className={`flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                <Phone className="w-4 h-4 text-blue-500" />
                <span>{hospital.phone}</span>
              </div>
            </div>

            <div className={`flex items-center gap-2 text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              <Stethoscope className="w-4 h-4 text-green-500" />
              <span>{hospital.doctors}</span>
            </div>

            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              Get Directions
            </button>
          </div>
        ))}
      </div>

      <div className={`border rounded-lg p-4 ${
        isDark ? 'bg-red-900/30 border-red-500/50' : 'bg-red-50 border-red-200'
      }`}>
        <button className="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 transition-colors flex items-center justify-center gap-2">
          <Phone className="w-5 h-5" />
          <span>Emergency Consultation - Call Now</span>
        </button>
        <p className={`text-sm text-center mt-2 ${isDark ? 'text-red-300' : 'text-red-700'}`}>
          For urgent medical assistance, contact nearest emergency facility
        </p>
      </div>
    </div>
  );
}
