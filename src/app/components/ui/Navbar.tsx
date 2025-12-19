import { useState } from 'react';
import { Heart, Moon, Sun, Bell, User, Menu, X, Settings } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  userName?: string;
}

export function Navbar({ isDark, toggleTheme, userName = "Priya Sharma" }: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const notifications = [
    { id: 1, text: 'Health checkup reminder', type: 'warning', time: '2h ago' },
    { id: 2, text: 'New health insights available', type: 'info', time: '5h ago' },
    { id: 3, text: 'Monthly report ready', type: 'success', time: '1d ago' },
  ];

  return (
    <nav className={`${isDark ? 'bg-gray-900 border-purple-500' : 'bg-white border-purple-400'} shadow-lg border-b-4 sticky top-0 z-50 transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg shadow-lg">
              <Heart className="w-8 h-8 text-white" fill="white" />
            </div>
            <div className="hidden md:block">
              <h1 className={`${isDark ? 'text-white' : 'text-gray-900'} text-lg leading-tight`}>
                Women's Health Intelligence
              </h1>
              <p className={`${isDark ? 'text-purple-300' : 'text-purple-600'} text-xs`}>
                AI-Powered Anaemia & PCOD Care Platform
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-lg transition-all duration-300 ${
                isDark 
                  ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400' 
                  : 'bg-purple-100 hover:bg-purple-200 text-purple-700'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2.5 rounded-lg relative transition-all duration-300 ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700 text-purple-300' 
                    : 'bg-purple-100 hover:bg-purple-200 text-purple-700'
                }`}
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-pink-500 rounded-full border-2 border-white"></span>
              </button>

              {showNotifications && (
                <div className={`absolute right-0 mt-2 w-80 rounded-lg shadow-xl ${
                  isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                }`}>
                  <div className={`p-3 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                    <h3 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 border-b ${
                          isDark 
                            ? 'border-gray-700 hover:bg-gray-700' 
                            : 'border-gray-100 hover:bg-purple-50'
                        } cursor-pointer transition-colors`}
                      >
                        <p className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                          {notif.text}
                        </p>
                        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
                          {notif.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                  isDark 
                    ? 'bg-gray-800 hover:bg-gray-700' 
                    : 'bg-purple-100 hover:bg-purple-200'
                }`}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className={`${isDark ? 'text-white' : 'text-gray-900'} hidden lg:block`}>
                  {userName}
                </span>
              </button>

              {showProfile && (
                <div className={`absolute right-0 mt-2 w-56 rounded-lg shadow-xl ${
                  isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                }`}>
                  <div className={`p-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                    <p className={`${isDark ? 'text-white' : 'text-gray-900'}`}>{userName}</p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Age: 16 years</p>
                  </div>
                  <button className={`w-full text-left px-4 py-3 text-sm flex items-center gap-2 ${
                    isDark 
                      ? 'text-gray-300 hover:bg-gray-700' 
                      : 'text-gray-700 hover:bg-purple-50'
                  }`}>
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                  <button className={`w-full text-left px-4 py-3 text-sm ${
                    isDark 
                      ? 'text-red-400 hover:bg-gray-700' 
                      : 'text-red-600 hover:bg-red-50'
                  }`}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden pb-4 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
            <div className="flex flex-col gap-2">
              <button
                onClick={toggleTheme}
                className={`flex items-center gap-2 p-3 rounded-lg ${
                  isDark 
                    ? 'bg-gray-800 text-white' 
                    : 'bg-purple-100 text-purple-700'
                }`}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
