import React, { useState, useEffect, useRef } from 'react';
import { User, Heart, MapPin, Phone, GraduationCap, Activity, Save, Loader2, AlertCircle, CheckCircle, Calendar, Camera, X, Edit2, XCircle } from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    height: '',
    weight: '',
    college: '',
    district: '',
    phone: ''
  });
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Token missing. Please log in again.');
      }

      const response = await fetch('http://localhost:5000/api/profile/', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (!response.ok) {
        let errorMessage = 'Failed to load profile';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (e) {
          errorMessage = `Server error (${response.status})`;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      
      // Set profile data
      setProfile({
        name: data.name || '',
        age: data.age ? String(data.age) : '',
        height: data.height || '',
        weight: data.weight || '',
        college: data.college || '',
        district: data.district || '',
        phone: data.phone || ''
      });

      // Set profile photo
      if (data.profile_photo) {
        setProfilePhoto(`http://localhost:5000/static/${data.profile_photo}`);
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);
      setError(null);
      setSuccess(false);

      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Token missing. Please log in again.');
      }

      // First, upload photo if there's a new one
      if (photoFile) {
        await uploadPhoto();
      }

      // Log the data being sent
      console.log('📤 Sending profile data:', profile);
      console.log('📤 Profile data as JSON:', JSON.stringify(profile));

      // Then update profile data
      const response = await fetch('http://localhost:5000/api/profile/', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify(profile),
      });

      console.log('📥 Response status:', response.status);

      if (!response.ok) {
        let errorMessage = 'Failed to update profile';
        try {
          const errorData = await response.json();
          console.log('❌ Error response:', errorData);
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (e) {
          errorMessage = `Server error (${response.status})`;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      console.log('✅ Response data:', data);
      
      // Update state with response data to keep values
      setProfile({
        name: data.name || profile.name,
        age: data.age ? String(data.age) : profile.age,
        height: data.height || profile.height,
        weight: data.weight || profile.weight,
        college: data.college || profile.college,
        district: data.district || profile.district,
        phone: data.phone || profile.phone
      });

      console.log('✅ Profile state updated:', {
        name: data.name || profile.name,
        age: data.age ? String(data.age) : profile.age
      });

      setSuccess(true);
      setIsEditing(false); // Exit edit mode after successful save
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Error updating profile:', err);
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setSaving(false);
    }
  };

  const uploadPhoto = async () => {
    if (!photoFile) return;

    try {
      setUploadingPhoto(true);
      const token = localStorage.getItem('token');
      
      const formData = new FormData();
      formData.append('profile_photo', photoFile);

      const response = await fetch('http://localhost:5000/api/profile/upload-photo', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload photo');
      }

      const data = await response.json();
      if (data.profile_photo) {
        setProfilePhoto(`http://localhost:5000/static/${data.profile_photo}`);
      }
      setPhotoFile(null);
    } catch (err) {
      console.error('Error uploading photo:', err);
      throw err;
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/png', 'image/jpg', 'image/jpeg', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setError('Please select a valid image file (PNG, JPG, JPEG, GIF, or WEBP)');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }

      setPhotoFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeletePhoto = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/profile/photo', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        credentials: 'include',
      });

      if (response.ok) {
        setProfilePhoto(null);
        setPhotoFile(null);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Error deleting photo:', err);
      setError('Failed to delete photo');
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative inline-block">
            <div className="w-20 h-20 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            <Heart className="w-8 h-8 text-pink-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <p className="mt-4 text-gray-600 font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8 px-4">
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-slide-in {
          animation: slideIn 0.5s ease-out forwards;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .gradient-border {
          position: relative;
          background: white;
          border-radius: 1rem;
        }
        .gradient-border::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 1rem;
          padding: 2px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0.6;
          pointer-events: none;
        }
        .input-glow:focus {
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
        }
      `}</style>

      <div className="max-w-4xl mx-auto animate-slide-in">
        {/* Header Card */}
        <div className="gradient-border mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32 animate-float pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24 animate-float pointer-events-none" style={{ animationDelay: '1s' }}></div>

            <div className="relative z-10 flex items-center">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm p-4 rounded-full mr-4">
                <User className="w-12 h-12" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Health Profile</h1>
                <p className="text-purple-100 mt-1">Manage your health information</p>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-white rounded-xl shadow-lg p-4 border-l-4 border-red-500 animate-slide-in">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-red-800 font-medium">Error</p>
                <p className="text-red-600 text-sm mt-1">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="mt-2 text-sm text-red-600 hover:text-red-800 underline font-medium"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow-lg p-4 border-l-4 border-green-500 animate-slide-in">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
              <p className="text-green-800 font-medium">Profile updated successfully!</p>
            </div>
          </div>
        )}

        {/* Profile Photo Section */}
        <div className="gradient-border mb-8">
          <div className="bg-white p-8 rounded-xl relative z-10">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Camera className="w-5 h-5 mr-2 text-purple-600" />
              Profile Photo
            </h2>
            
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center">
                  {profilePhoto ? (
                    <img 
                      src={profilePhoto} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-gray-400" />
                  )}
                </div>
                {profilePhoto && (
                  <button
                    onClick={handleDeletePhoto}
                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpg,image/jpeg,image/gif,image/webp"
                  onChange={handlePhotoSelect}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingPhoto}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                >
                  {uploadingPhoto ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin inline mr-2" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Camera className="w-4 h-4 inline mr-2" />
                      {profilePhoto ? 'Change Photo' : 'Upload Photo'}
                    </>
                  )}
                </button>
                <p className="text-sm text-gray-500 mt-2">
                  Supported formats: PNG, JPG, JPEG, GIF, WEBP (Max 5MB)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="gradient-border">
          <div className="bg-white p-8 rounded-xl relative z-10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
              
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsEditing(false);
                    loadProfile(); // Reload original data
                  }}
                  className="flex items-center gap-2 bg-gray-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-gray-600 transition-all duration-300"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2 relative z-20">
                <label htmlFor="name" className="flex items-center text-sm font-semibold text-gray-700">
                  <User className="w-4 h-4 mr-2 text-purple-600" />
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 input-glow transition-all duration-300 bg-white relative z-20 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              {/* Age */}
              <div className="space-y-2 relative z-20">
                <label htmlFor="age" className="flex items-center text-sm font-semibold text-gray-700">
                  <Calendar className="w-4 h-4 mr-2 text-indigo-600" />
                  Age
                </label>
                <input
                  id="age"
                  type="number"
                  name="age"
                  value={profile.age}
                  onChange={handleChange}
                  placeholder="Enter your age"
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 input-glow transition-all duration-300 bg-white relative z-20 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              {/* Height */}
              <div className="space-y-2 relative z-20">
                <label htmlFor="height" className="flex items-center text-sm font-semibold text-gray-700">
                  <Activity className="w-4 h-4 mr-2 text-purple-600" />
                  Height (cm)
                </label>
                <input
                  id="height"
                  type="number"
                  name="height"
                  value={profile.height}
                  onChange={handleChange}
                  placeholder="Enter your height"
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 input-glow transition-all duration-300 bg-white relative z-20 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  step="0.01"
                />
              </div>

              {/* Weight */}
              <div className="space-y-2 relative z-20">
                <label htmlFor="weight" className="flex items-center text-sm font-semibold text-gray-700">
                  <Heart className="w-4 h-4 mr-2 text-pink-600" />
                  Weight (kg)
                </label>
                <input
                  id="weight"
                  type="number"
                  name="weight"
                  value={profile.weight}
                  onChange={handleChange}
                  placeholder="Enter your weight"
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500 input-glow transition-all duration-300 bg-white relative z-20 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  step="0.01"
                />
              </div>

              {/* College */}
              <div className="space-y-2 relative z-20">
                <label htmlFor="college" className="flex items-center text-sm font-semibold text-gray-700">
                  <GraduationCap className="w-4 h-4 mr-2 text-blue-600" />
                  College
                </label>
                <input
                  id="college"
                  type="text"
                  name="college"
                  value={profile.college}
                  onChange={handleChange}
                  placeholder="Enter your college name"
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 input-glow transition-all duration-300 bg-white relative z-20 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              {/* District */}
              <div className="space-y-2 relative z-20">
                <label htmlFor="district" className="flex items-center text-sm font-semibold text-gray-700">
                  <MapPin className="w-4 h-4 mr-2 text-green-600" />
                  District
                </label>
                <input
                  id="district"
                  type="text"
                  name="district"
                  value={profile.district}
                  onChange={handleChange}
                  placeholder="Enter your district"
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 input-glow transition-all duration-300 bg-white relative z-20 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2 md:col-span-2 relative z-20">
                <label htmlFor="phone" className="flex items-center text-sm font-semibold text-gray-700">
                  <Phone className="w-4 h-4 mr-2 text-indigo-600" />
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 input-glow transition-all duration-300 bg-white relative z-20 disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>
            </div>

            {/* Save Button - Only show when editing */}
            {isEditing && (
              <button
                onClick={handleSubmit}
                disabled={saving}
                className="mt-8 w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center relative z-20"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2" />
                    Save Profile
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 shadow-lg">
          <div className="flex items-start">
            <div className="bg-white p-2 rounded-lg mr-4">
              <Heart className="w-6 h-6 text-pink-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Health Information</h3>
              <p className="text-sm text-gray-600">
                Keep your health profile up to date for personalized health recommendations and tracking.
                Your information is secure and confidential.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;