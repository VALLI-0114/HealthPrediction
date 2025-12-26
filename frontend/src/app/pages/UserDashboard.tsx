import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Droplets, Activity, Globe, User, LogOut, ChevronDown, Sparkles } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

export default function HealthDashboard() {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Add Language State
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");

  // Add Translation Dictionary
  const translations = {
    en: {
      appTitle: "Women's Health Intelligence",
      subtitle: "AI-Powered Anaemia & PCOD Care Platform",
      welcome: "Welcome back",
      welcomeDesc: "Empowering adolescent girls with AI-driven health insights for early detection and prevention of Anaemia & PCOD",
      tools: "Health Screening Tools",
      loading: "Loading your dashboard...",
      profile: "Profile",
      logout: "Logout",
      footer: "Built for preventive healthcare using AI",
      disclaimer: "AI predictions are assistive and not a medical diagnosis",
      features: {
        anaemia: {
          title: "Anaemia Detector",
          desc: "AI-based screening using haemoglobin levels and body parameters. Get early detection for better health outcomes.",
          btn: "Check Anaemia",
        },
        pcod: {
          title: "PCOD Detector",
          desc: "AI-based risk prediction using menstrual patterns and health indicators. Early screening for preventive care.",
          btn: "Check PCOD",
        },
        combined: {
          title: "Combined Health Assessment",
          desc: "Integrated Anaemia and PCOD health analysis for comprehensive screening and holistic wellness insights.",
          btn: "Check Overall Health",
        },
      },
    },
    te: {
      appTitle: "మహిళల ఆరోగ్య మేధస్సు",
      subtitle: "AI ఆధారిత అనీమియా & PCOD సంరక్షణ",
      welcome: "మళ్లీ స్వాగతం",
      welcomeDesc: "అనీమియా మరియు PCOD ను ముందుగా గుర్తించేందుకు AI ఆధారిత ఆరోగ్య సమాచారం",
      tools: "ఆరోగ్య స్క్రీనింగ్ సాధనాలు",
      loading: "డ్యాష్‌బోర్డ్ లోడ్ అవుతోంది...",
      profile: "ప్రొఫైల్",
      logout: "లాగ్ అవుట్",
      footer: "AI ఆధారిత నివారణ ఆరోగ్య సంరక్షణ",
      disclaimer: "ఇవి వైద్య నిర్ధారణలు కావు",
      features: {
        anaemia: {
          title: "అనీమియా పరీక్ష",
          desc: "హిమోగ్లోబిన్ ఆధారంగా AI స్క్రీనింగ్ ద్వారా మెరుగైన ఆరోగ్య ఫలితాలు పొందండి.",
          btn: "అనీమియా తనిఖీ",
        },
        pcod: {
          title: "PCOD పరీక్ష",
          desc: "మాసిక ధర్మ సూచకాల ఆధారంగా ముందస్తు అంచనా మరియు నివారణ సంరక్షణ.",
          btn: "PCOD తనిఖీ",
        },
        combined: {
          title: "సంపూర్ణ ఆరోగ్య పరీక్ష",
          desc: "అనీమియా & PCOD సమగ్ర విశ్లేషణ మరియు సంపూర్ణ ఆరోగ్య సమాచారం.",
          btn: "ఆరోగ్య స్థితి చూడండి",
        },
      },
    },
    hi: {
      appTitle: "महिला स्वास्थ्य बुद्धिमत्ता",
      subtitle: "AI आधारित एनीमिया और PCOD देखभाल",
      welcome: "स्वागत है",
      welcomeDesc: "एनीमिया और PCOD की प्रारंभिक पहचान हेतु AI आधारित स्वास्थ्य जानकारी",
      tools: "स्वास्थ्य जांच उपकरण",
      loading: "डैशबोर्ड लोड हो रहा है...",
      profile: "प्रोफ़ाइल",
      logout: "लॉगआउट",
      footer: "AI आधारित निवारक स्वास्थ्य सेवा",
      disclaimer: "यह चिकित्सीय निदान नहीं है",
      features: {
        anaemia: {
          title: "एनीमिया जांच",
          desc: "बेहतर स्वास्थ्य परिणामों के लिए हीमोग्लोबिन आधारित AI स्क्रीनिंग।",
          btn: "एनीमिया जांचें",
        },
        pcod: {
          title: "PCOD जांच",
          desc: "मासिक धर्म संकेतकों पर आधारित निवारक देखभाल और प्रारंभिक स्क्रीनिंग।",
          btn: "PCOD जांचें",
        },
        combined: {
          title: "संयुक्त स्वास्थ्य जांच",
          desc: "एनीमिया और PCOD का व्यापक विश्लेषण और समग्र स्वास्थ्य जानकारी।",
          btn: "स्वास्थ्य जांचें",
        },
      },
    },
  };

  const t = translations[lang];

  // Updated features array using translation keys
  const features = [
    {
      id: 1,
      icon: Droplets,
      title: t.features.anaemia.title,
      description: t.features.anaemia.desc,
      buttonText: t.features.anaemia.btn,
      color: '#8B5CF6',
      route: '/anaemia-check'
    },
    {
      id: 2,
      icon: Heart,
      title: t.features.pcod.title,
      description: t.features.pcod.desc,
      buttonText: t.features.pcod.btn,
      color: '#EC4899',
      route: '/pcod-check'
    },
    {
      id: 3,
      icon: Activity,
      title: t.features.combined.title,
      description: t.features.combined.desc,
      buttonText: t.features.combined.btn,
      color: '#9333EA',
      route: '/combined-check'
    }
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setUserData(JSON.parse(storedUser));
        }
        const userResponse = await fetch(`${API_BASE_URL}/auth/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        if (userResponse.ok) {
          const user = await userResponse.json();
          setUserData(user);
          localStorage.setItem('user', JSON.stringify(user));
        } else if (userResponse.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
          return;
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [navigate]);

  const handleProfileClick = async (action) => {
    if (action === 'logout') {
      try {
        const token = localStorage.getItem('token');
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
      } catch (err) {
        console.error('Logout error:', err);
      } finally {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
      }
    } else if (action === 'profile') {
      navigate('/profile');
    }
    setShowProfileMenu(false);
  };

  const handleScreeningClick = (route) => {
    navigate(route);
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #F9F5FF 0%, #FAE8FF 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '60px', 
            height: '60px', 
            border: '4px solid #E9D5FF', 
            borderTop: '4px solid #8B5CF6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }} />
          <p style={{ color: '#6B7280', fontSize: '16px', fontWeight: '500' }}>{t.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #F9F5FF 0%, #FAE8FF 100%)',
      minHeight: '100vh',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <header style={{
        background: '#FFFFFF',
        borderBottom: '1px solid rgba(139, 92, 246, 0.1)',
        padding: '16px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
            cursor: 'pointer'
          }}
          onClick={handleLogoClick}
          >
            <Heart size={24} />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#1F2937' }}>
              {t.appTitle}
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#9CA3AF' }}>
              {t.subtitle}
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {/* Language Switch Button */}
          <button 
            onClick={() => {
              const next = lang === "en" ? "te" : lang === "te" ? "hi" : "en";
              setLang(next);
              localStorage.setItem("lang", next);
            }}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#6B7280',
              fontSize: '14px',
              fontWeight: '500',
              padding: '8px 12px',
              borderRadius: '6px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#F3E8FF'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
          >
            <Globe size={18} />
            {lang.toUpperCase()}
          </button>

          {/* Profile Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 12px',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                backgroundColor: showProfileMenu ? '#F3E8FF' : 'transparent'
              }}
              onMouseEnter={(e) => !showProfileMenu && (e.currentTarget.style.backgroundColor = '#F3E8FF')}
              onMouseLeave={(e) => !showProfileMenu && (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <div style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: '600',
                fontSize: '14px'
              }}>
                {userData?.full_name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div style={{ textAlign: 'left' }}>
                <p style={{ margin: 0, fontSize: '12px', color: '#9CA3AF' }}>{t.welcome},</p>
                <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#1F2937' }}>
                  {userData?.full_name || 'User'}
                </p>
              </div>
              <ChevronDown size={18} color="#6B7280" style={{
                transition: 'transform 0.3s ease',
                transform: showProfileMenu ? 'rotate(180deg)' : 'rotate(0deg)'
              }} />
            </button>

            {showProfileMenu && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '8px',
                background: '#FFFFFF',
                borderRadius: '8px',
                border: '1px solid rgba(139, 92, 246, 0.15)',
                boxShadow: '0 8px 24px rgba(139, 92, 246, 0.15)',
                minWidth: '180px',
                overflow: 'hidden',
                animation: 'dropDown 0.3s ease-out'
              }}>
                <button
                  onClick={() => handleProfileClick('profile')}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: '#1F2937',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'all 0.2s ease',
                    borderBottom: '1px solid rgba(139, 92, 246, 0.1)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#F3E8FF'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                >
                  <User size={18} color="#8B5CF6" />
                  {t.profile}
                </button>
                <button
                  onClick={() => handleProfileClick('logout')}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: '#EF4444',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#FEE2E2'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                >
                  <LogOut size={18} color="#EF4444" />
                  {t.logout}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ 
        padding: '40px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%'
      }}>
        {/* Welcome Banner */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08), rgba(236, 72, 153, 0.08))',
          borderRadius: '14px',
          padding: '32px 36px',
          marginBottom: '40px',
          border: '2px solid rgba(139, 92, 246, 0.15)',
          animation: 'slideDown 0.6s ease-out',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <Sparkles size={32} color="#8B5CF6" strokeWidth={2} />
            <div>
              <h2 style={{
                margin: '0 0 6px 0',
                fontSize: '22px',
                fontWeight: '700',
                color: '#1F2937'
              }}>
                {t.welcome}, {userData?.full_name || 'User'}! 👋
              </h2>
              <p style={{
                margin: 0,
                fontSize: '15px',
                color: '#8B5CF6',
                fontWeight: '500',
                lineHeight: '1.6'
              }}>
                {t.welcomeDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Detectors Section */}
        <div style={{
          marginBottom: '20px'
        }}>
          <h2 style={{
            margin: '0 0 24px 0',
            fontSize: '20px',
            fontWeight: '700',
            color: '#1F2937'
          }}>
            {t.tools}
          </h2>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px'
          }}>
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  onMouseEnter={() => setHoveredCard(feature.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleScreeningClick(feature.route)}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '12px',
                    padding: '26px 30px',
                    border: hoveredCard === feature.id ? '2px solid #8B5CF6' : '2px solid rgba(139, 92, 246, 0.1)',
                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transform: hoveredCard === feature.id ? 'translateX(8px)' : 'translateX(0)',
                    boxShadow: hoveredCard === feature.id 
                      ? '0 12px 32px rgba(139, 92, 246, 0.2)'
                      : '0 2px 8px rgba(0, 0, 0, 0.03)',
                    cursor: 'pointer',
                    animation: `slideUp 0.5s ease-out ${idx * 0.12}s backwards`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '28px',
                    width: '100%'
                  }}
                >
                  <div style={{
                    width: '68px',
                    height: '68px',
                    background: 'linear-gradient(135deg, #F3E8FF, #FDF2F8)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.3s ease',
                    transform: hoveredCard === feature.id ? 'scale(1.12) rotate(-5deg)' : 'scale(1)',
                    boxShadow: hoveredCard === feature.id ? `0 8px 16px ${feature.color}20` : 'none'
                  }}>
                    <Icon size={38} color={feature.color} strokeWidth={1.5} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      margin: '0 0 10px 0',
                      fontSize: '18px',
                      fontWeight: '700',
                      color: '#1F2937'
                    }}>
                      {feature.title}
                    </h3>
                    <p style={{
                      margin: 0,
                      fontSize: '14px',
                      color: '#6B7280',
                      lineHeight: '1.6'
                    }}>
                      {feature.description}
                    </p>
                  </div>

                  <button
                    style={{
                      padding: '12px 32px',
                      background: hoveredCard === feature.id
                        ? 'linear-gradient(90deg, #7C3AED, #D946EF)'
                        : 'linear-gradient(90deg, #8B5CF6, #EC4899)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      flexShrink: 0,
                      transform: hoveredCard === feature.id ? 'scale(1.05)' : 'scale(1)',
                      boxShadow: hoveredCard === feature.id
                        ? '0 8px 20px rgba(139, 92, 246, 0.3)'
                        : '0 4px 12px rgba(139, 92, 246, 0.2)',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <span>✓</span>
                    {feature.buttonText}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        background: '#FFFFFF',
        borderTop: '1px solid rgba(139, 92, 246, 0.1)',
        padding: '28px 40px',
        marginTop: 'auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#8B5CF6',
            fontSize: '13px',
            fontWeight: '500'
          }}>
            <Heart size={16} />
            © 2025 {t.appTitle}
          </div>

          <div style={{
            fontSize: '13px',
            color: '#6B7280',
            fontWeight: '500'
          }}>
            {t.footer}
          </div>

          <div style={{
            display: 'flex',
            gap: '24px'
          }}>
            <button style={{
              background: 'none',
              border: 'none',
              color: '#6B7280',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#8B5CF6'}
            onMouseLeave={(e) => e.target.style.color = '#6B7280'}
            >
              Contact
            </button>
            <button style={{
              background: 'none',
              border: 'none',
              color: '#6B7280',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#8B5CF6'}
            onMouseLeave={(e) => e.target.style.color = '#6B7280'}
            >
              Help
            </button>
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          marginTop: '18px',
          fontSize: '12px',
          color: '#9CA3AF',
          borderTop: '1px solid rgba(139, 92, 246, 0.05)',
          paddingTop: '18px'
        }}>
          {t.disclaimer}
        </div>
      </footer>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes dropDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; }
      `}</style>
    </div>
  );
}