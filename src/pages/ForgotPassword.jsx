import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Globe, Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { useRube } from '../contexts/RubeContext'

const ForgotPassword = () => {
  const { language } = useRube()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      setEmailSent(true)
    }, 2000)
  }

  const text = {
    en: {
      forgotPassword: 'Forgot password?',
      subtitle: 'No worries, we\'ll send you reset instructions.',
      email: 'Email address',
      sendReset: 'Send reset instructions',
      sending: 'Sending...',
      backToLogin: 'Back to login',
      emailSentTitle: 'Check your email',
      emailSentDesc: 'We sent a password reset link to',
      emailSentInstructions: 'Didn\'t receive the email? Check your spam folder or try another email address.',
      resend: 'Resend email',
      or: 'or'
    },
    ar: {
      forgotPassword: 'نسيت كلمة المرور؟',
      subtitle: 'لا تقلق، سنرسل لك تعليمات إعادة التعيين.',
      email: 'عنوان البريد الإلكتروني',
      sendReset: 'إرسال تعليمات إعادة التعيين',
      sending: 'جاري الإرسال...',
      backToLogin: 'العودة لتسجيل الدخول',
      emailSentTitle: 'تحقق من بريدك الإلكتروني',
      emailSentDesc: 'لقد أرسلنا رابط إعادة تعيين كلمة المرور إلى',
      emailSentInstructions: 'لم تستلم البريد الإلكتروني؟ تحقق من مجلد البريد المزعج أو جرب عنوان بريد إلكتروني آخر.',
      resend: 'إعادة إرسال البريد الإلكتروني',
      or: 'أو'
    }
  }

  const t = text[language] || text.en

  if (emailSent) {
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

          {/* Success Card */}
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center animate-slide-up">
            <div className="mb-6">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4 animate-bounce-in" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.emailSentTitle}</h2>
              <p className="text-gray-600 mb-4">{t.emailSentDesc}</p>
              <p className="font-medium text-primary-600 bg-primary-50 px-4 py-2 rounded-lg">
                {email}
              </p>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              {t.emailSentInstructions}
            </p>

            <div className="space-y-4">
              <button
                onClick={() => handleSubmit({ preventDefault: () => {} })}
                className="w-full btn-secondary mobile-button transform hover:scale-[1.02] transition-all duration-200"
              >
                {t.resend}
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">{t.or}</span>
                </div>
              </div>

              <Link
                to="/login"
                className="w-full inline-flex items-center justify-center btn-primary mobile-button group transform hover:scale-[1.02] transition-all duration-200"
              >
                <ArrowLeft className={`${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'} h-4 w-4 group-hover:-translate-x-1 transition-transform`} />
                {t.backToLogin}
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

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

        {/* Forgot Password Card */}
        <div className="bg-white rounded-2xl shadow-soft p-8 animate-slide-up">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.forgotPassword}</h2>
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Send Reset Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary mobile-button group relative overflow-hidden transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-70"
            >
              <span className="relative z-10">
                {loading ? t.sending : t.sendReset}
              </span>
              {loading && (
                <div className="absolute inset-0 bg-primary-700 animate-pulse" />
              )}
            </button>

            {/* Back to Login */}
            <div className="text-center">
              <Link
                to="/login"
                className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700 transition-colors hover:underline group"
              >
                <ArrowLeft className={`${language === 'ar' ? 'ml-1 rotate-180' : 'mr-1'} h-4 w-4 group-hover:-translate-x-1 transition-transform`} />
                {t.backToLogin}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword