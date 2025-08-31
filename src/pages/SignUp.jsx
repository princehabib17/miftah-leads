import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Mail, Lock, Eye, EyeOff, User, ArrowRight, Check } from 'lucide-react'
import { useRube } from '../contexts/RubeContext'

const SignUp = ({ onSignUp }) => {
  const { language } = useRube()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  })

  const [passwordStrength, setPasswordStrength] = useState(0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      return
    }
    
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      onSignUp()
    }, 2000)
  }

  const handleGoogleSignUp = () => {
    setLoading(true)
    // Simulate Google OAuth
    setTimeout(() => {
      setLoading(false)
      onSignUp()
    }, 2000)
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // Calculate password strength
    if (name === 'password') {
      let strength = 0
      if (value.length >= 8) strength++
      if (/[A-Z]/.test(value)) strength++
      if (/[0-9]/.test(value)) strength++
      if (/[^A-Za-z0-9]/.test(value)) strength++
      setPasswordStrength(strength)
    }
  }

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case 1: return 'bg-red-500'
      case 2: return 'bg-yellow-500'
      case 3: return 'bg-blue-500'
      case 4: return 'bg-green-500'
      default: return 'bg-gray-300'
    }
  }

  const getPasswordStrengthText = () => {
    const strengthTexts = {
      en: ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'],
      ar: ['ضعيف جداً', 'ضعيف', 'مقبول', 'جيد', 'قوي']
    }
    return strengthTexts[language]?.[passwordStrength] || strengthTexts.en[passwordStrength]
  }

  const text = {
    en: {
      createAccount: 'Create your account',
      subtitle: 'Join thousands of sales professionals',
      fullName: 'Full name',
      email: 'Email address',
      password: 'Password',
      confirmPassword: 'Confirm password',
      agreeTerms: 'I agree to the Terms of Service and Privacy Policy',
      signUp: 'Create account',
      creating: 'Creating account...',
      googleSign: 'Continue with Google',
      haveAccount: 'Already have an account?',
      signIn: 'Sign in',
      or: 'or',
      passwordsDontMatch: 'Passwords do not match',
      passwordRequirements: 'Password must contain at least 8 characters'
    },
    ar: {
      createAccount: 'إنشاء حسابك',
      subtitle: 'انضم إلى آلاف المختصين في المبيعات',
      fullName: 'الاسم الكامل',
      email: 'عنوان البريد الإلكتروني',
      password: 'كلمة المرور',
      confirmPassword: 'تأكيد كلمة المرور',
      agreeTerms: 'أوافق على شروط الخدمة وسياسة الخصوصية',
      signUp: 'إنشاء حساب',
      creating: 'جاري إنشاء الحساب...',
      googleSign: 'المتابعة مع جوجل',
      haveAccount: 'لديك حساب بالفعل؟',
      signIn: 'تسجيل دخول',
      or: 'أو',
      passwordsDontMatch: 'كلمات المرور غير متطابقة',
      passwordRequirements: 'يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل'
    }
  }

  const t = text[language] || text.en

  const passwordsMatch = formData.password === formData.confirmPassword

  return (
    <div 
      className={`min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center mobile-padding py-8 ${language === 'ar' ? 'arabic-text' : ''}`}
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

        {/* Sign Up Card */}
        <div className="bg-white rounded-2xl shadow-soft p-8 animate-slide-up">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.createAccount}</h2>
            <p className="text-gray-600">{t.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name Field */}
            <div className="group">
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                {t.fullName}
              </label>
              <div className="relative">
                <User className={`absolute top-3 ${language === 'ar' ? 'right-3' : 'left-3'} h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors`} />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  className={`input-field ${language === 'ar' ? 'pr-10' : 'pl-10'} group-focus-within:ring-2 group-focus-within:ring-primary-500 transition-all duration-200`}
                  placeholder={t.fullName}
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
            </div>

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
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex space-x-1 mb-1">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                          i < passwordStrength ? getPasswordStrengthColor() : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-600">{getPasswordStrengthText()}</p>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="group">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                {t.confirmPassword}
              </label>
              <div className="relative">
                <Lock className={`absolute top-3 ${language === 'ar' ? 'right-3' : 'left-3'} h-5 w-5 text-gray-400 group-focus-within:text-primary-600 transition-colors`} />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  className={`input-field ${language === 'ar' ? 'px-10' : 'pl-10 pr-10'} group-focus-within:ring-2 group-focus-within:ring-primary-500 transition-all duration-200 ${
                    formData.confirmPassword && !passwordsMatch ? 'border-red-500 ring-red-500' : ''
                  }`}
                  placeholder={t.confirmPassword}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className={`absolute top-3 ${language === 'ar' ? 'left-3' : 'right-3'} text-gray-400 hover:text-gray-600 transition-colors`}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {formData.confirmPassword && !passwordsMatch && (
                <p className="text-red-500 text-xs mt-1">{t.passwordsDontMatch}</p>
              )}
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start space-x-3">
              <input
                id="agreeTerms"
                name="agreeTerms"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded transition-colors"
                checked={formData.agreeTerms}
                onChange={handleChange}
              />
              <label htmlFor="agreeTerms" className="text-sm text-gray-600 leading-5">
                {t.agreeTerms}
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={loading || !passwordsMatch || !formData.agreeTerms}
              className="w-full btn-primary mobile-button group relative overflow-hidden transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-70"
            >
              <span className="relative z-10 flex items-center justify-center">
                {loading ? t.creating : t.signUp}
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

            {/* Google Sign Up */}
            <button
              type="button"
              onClick={handleGoogleSignUp}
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

          {/* Sign In Link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              {t.haveAccount}{' '}
              <Link 
                to="/login" 
                className="font-medium text-primary-600 hover:text-primary-700 transition-colors hover:underline"
              >
                {t.signIn}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUp