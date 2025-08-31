import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import VoiceAgents from './pages/VoiceAgents'
import VoiceAgentsEnhanced from './pages/VoiceAgentsEnhanced'
import LeadDiscovery from './pages/LeadDiscovery'
import LogicBuilder from './pages/LogicBuilder'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import SplashScreen from './pages/SplashScreen'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import ForgotPassword from './pages/ForgotPassword'
import Onboarding from './components/Onboarding'
import { RubeProvider, useRube } from './contexts/RubeContext'

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showSplash, setShowSplash] = useState(true)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const { language, updateSettings } = useRube()

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('authToken')
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding')
    
    if (token) {
      setIsAuthenticated(true)
      setShowSplash(false)
      
      if (!hasSeenOnboarding) {
        setShowOnboarding(true)
      }
    }
  }, [])

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en'
    updateSettings({ language: newLang })
  }

  const handleLogin = () => {
    localStorage.setItem('authToken', 'demo-token')
    setIsAuthenticated(true)
    
    // Show onboarding for new users
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding')
    if (!hasSeenOnboarding) {
      setShowOnboarding(true)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    setIsAuthenticated(false)
  }

  const handleSplashComplete = () => {
    setShowSplash(false)
  }

  const handleOnboardingComplete = () => {
    localStorage.setItem('hasSeenOnboarding', 'true')
    setShowOnboarding(false)
  }

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} language={language} />
  }

  // Show authentication pages if not authenticated
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/signup" element={<SignUp onSignUp={handleLogin} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="*" element={<Login onLogin={handleLogin} />} />
      </Routes>
    )
  }

  // Show onboarding for new users
  if (isAuthenticated && showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  // Show main app if authenticated
  return (
    <div className={`min-h-screen bg-gray-50 animate-fade-in ${language === 'ar' ? 'arabic-text' : ''}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} language={language} />

      <div className={language === 'ar' ? 'lg:pr-64' : 'lg:pl-64'}>
        <Header
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          language={language}
          toggleLanguage={toggleLanguage}
          onLogout={handleLogout}
        />

        <main className="py-6 animate-slide-up">
          <div className="mx-auto max-w-7xl mobile-padding">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/leads" element={<Leads />} />
              <Route path="/voice-agents" element={<VoiceAgents />} />
              <Route path="/voice-agents-enhanced" element={<VoiceAgentsEnhanced />} />
              <Route path="/lead-discovery" element={<LeadDiscovery />} />
              <Route path="/logic-builder" element={<LogicBuilder />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <RubeProvider>
      <AppContent />
    </RubeProvider>
  )
}

export default App