import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useRube } from '../contexts/RubeContext'

const Login = ({ onLogin }) => {
  const { language } = useRube()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      onLogin()
    }, 1500)
  }

  const handleGoogleLogin = () => {
    setLoading(true)
    // Simulate Google OAuth
    setTimeout(() => {
      setLoading(false)
      onLogin()
    }, 2000)
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const text = {
    en: {
      welcome: 'Welcome back',
      subtitle: 'Sign in to your account',
      email: 'Email address',
      password: 'Password',
      forgotPassword: 'Forgot your password?',
      signIn: 'Sign in',
      signing: 'Signing in...',
      googleSign: 'Continue with Google',
      noAccount: "Don't have an account?",
      signUp: 'Sign up',
      or: 'or'
    },
    ar: {
      welcome: 'مرحباً بعودتك',
      subtitle: 'سجل دخولك إلى حسابك',
      email: 'عنوان البريد الإلكتروني',
      password: 'كلمة المرور',
      forgotPassword: 'نسيت كلمة المرور؟',
      signIn: 'تسجيل الدخول',
      signing: 'جاري تسجيل الدخول...',
      googleSign: 'المتابعة مع جوجل',
      noAccount: 'ليس لديك حساب؟',
      signUp: 'إنشاء حساب',
      or: 'أو'
    }
  }

  const t = text[language] || text.en

  return (
    <div 
      className={`min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center mobile-padding ${language === 'ar' ? 'arabic-text' : ''}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8 animate-bounce-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4 shadow-lg">
            <Globe className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gradient">
            {language === 'ar' ? 'مفتاح ليدز' : 'Miftah Leads'}
          </h1>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-soft p-8 animate-slide-up">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.welcome}</h2>
            <p className="text-gray-600">{t.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="group">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                {t.email}
              </label>
              <div className="relative">
                <Mail className={`absolute top-3 ${language === 'ar' ? 'right-3' : 'left-3'} h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors`} />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className={`input-field ${language === 'ar' ? 'pr-10' : 'pl-10'} group-focus-within:ring-2 group-focus-within:ring-primary-500 transition-all duration-200`}
                  placeholder={t.email}
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="group">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                {t.password}
              </label>
              <div className="relative">
                <Lock className={`absolute top-3 ${language === 'ar' ? 'right-3' : 'left-3'} h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors`} />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className={`input-field ${language === 'ar' ? 'px-10' : 'pl-10 pr-10'} group-focus-within:ring-2 group-focus-within:ring-primary-500 transition-all duration-200`}
                  placeholder={t.password}
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className={`absolute top-3 ${language === 'ar' ? 'left-3' : 'right-3'} text-gray-400 hover:text-gray-600 transition-colors`}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className={`text-${language === 'ar' ? 'left' : 'right'}`}>
              <Link 
                to="/forgot-password" 
                className="text-sm text-primary-600 hover:text-primary-700 transition-colors hover:underline"
              >
                {t.forgotPassword}
              </Link>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary mobile-button group relative overflow-hidden transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-70"
            >
              <span className="relative z-10 flex items-center justify-center">
                {loading ? t.signing : t.signIn}
                {!loading && (
                  <ArrowRight className={`${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'} h-4 w-4 group-hover:translate-x-1 transition-transform`} />
                )}
              </span>
              {loading && (
                <div className="absolute inset-0 bg-primary-700 animate-pulse" />
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">{t.or}</span>
              </div>
            </div>

            {/* Google Sign In */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white border border-gray-300 text-gray-700 mobile-button rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-[1.02] group disabled:opacity-70"
            >
              <div className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                {t.googleSign}
              </div>
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              {t.noAccount}{' '}
              <Link 
                to="/signup" 
                className="font-medium text-primary-600 hover:text-primary-700 transition-colors hover:underline"
              >
                {t.signUp}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login