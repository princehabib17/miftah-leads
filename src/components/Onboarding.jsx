import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Users, Phone, BarChart3, Globe } from 'lucide-react'
import { useRube } from '../contexts/RubeContext'

const Onboarding = ({ onComplete }) => {
  const { language } = useRube()
  const [currentStep, setCurrentStep] = useState(0)
  const navigate = useNavigate()

  const steps = [
    {
      icon: Users,
      titleEn: 'Welcome to Miftah Leads!',
      titleAr: 'مرحباً بك في مفتاح ليدز!',
      descEn: 'Your all-in-one solution for managing leads and making successful cold calls. Let\'s get you started in 3 simple steps.',
      descAr: 'الحل الشامل لإدارة العملاء المحتملين وإجراء المكالمات الباردة الناجحة. دعنا نبدأ في 3 خطوات بسيطة.',
      actionEn: 'Let\'s Begin',
      actionAr: 'لنبدأ',
      bgColor: 'from-blue-500 to-purple-600'
    },
    {
      icon: Phone,
      titleEn: 'Start with Your Leads',
      titleAr: 'ابدأ بعملائك المحتملين',
      descEn: 'Import your contacts or create new leads. You can add prospects manually or upload a CSV file to get started quickly.',
      descAr: 'استورد جهات الاتصال أو أنشئ عملاء محتملين جدد. يمكنك إضافة العملاء المحتملين يدوياً أو تحميل ملف CSV للبدء بسرعة.',
      actionEn: 'Go to Leads',
      actionAr: 'الذهاب للعملاء المحتملين',
      route: '/leads',
      bgColor: 'from-green-500 to-blue-500'
    },
    {
      icon: BarChart3,
      titleEn: 'Track Your Success',
      titleAr: 'تتبع نجاحك',
      descEn: 'Monitor your call performance, conversion rates, and lead progress. Use our analytics to improve your cold calling strategy.',
      descAr: 'راقب أداء مكالماتك ومعدلات التحويل وتقدم العملاء المحتملين. استخدم تحليلاتنا لتحسين استراتيجية المكالمات الباردة.',
      actionEn: 'View Analytics',
      actionAr: 'عرض التحليلات',
      route: '/analytics',
      bgColor: 'from-purple-500 to-pink-500'
    }
  ]

  const currentStepData = steps[currentStep]
  const Icon = currentStepData.icon
  const isLastStep = currentStep === steps.length - 1

  const handleNext = () => {
    if (isLastStep) {
      onComplete()
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  const handleActionClick = () => {
    if (currentStepData.route) {
      onComplete()
      navigate(currentStepData.route)
    } else {
      handleNext()
    }
  }

  const t = {
    skip: language === 'ar' ? 'تخطي' : 'Skip',
    back: language === 'ar' ? 'رجوع' : 'Back',
    finish: language === 'ar' ? 'إنهاء' : 'Finish'
  }

  return (
    <div 
      className={`fixed inset-0 z-50 bg-gradient-to-br ${currentStepData.bgColor} flex items-center justify-center mobile-padding ${language === 'ar' ? 'arabic-text' : ''}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,theme(colors.white/20)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,theme(colors.white/10)_0%,transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Skip button */}
        <button
          onClick={handleSkip}
          className={`absolute top-0 ${language === 'ar' ? 'left-0' : 'right-0'} text-white/80 hover:text-white text-sm font-medium transition-colors`}
        >
          {t.skip}
        </button>

        {/* Icon */}
        <div className="mb-8 animate-bounce-in">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl mb-6">
            <Icon className="h-12 w-12 text-white animate-pulse-glow" />
          </div>
        </div>

        {/* Content */}
        <div className="mb-12 animate-slide-up">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            {language === 'ar' ? currentStepData.titleAr : currentStepData.titleEn}
          </h1>
          <p className="text-white/90 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto">
            {language === 'ar' ? currentStepData.descAr : currentStepData.descEn}
          </p>
        </div>

        {/* Progress indicators */}
        <div className="flex justify-center space-x-3 mb-8">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index <= currentStep ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-6 py-3 text-white/80 hover:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
              language === 'ar' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            <ArrowLeft className={`h-5 w-5 ${language === 'ar' ? 'rotate-180' : ''}`} />
            <span>{t.back}</span>
          </button>

          <button
            onClick={handleActionClick}
            className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/90 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg group"
          >
            <span className="flex items-center space-x-2">
              <span>
                {language === 'ar' 
                  ? (isLastStep ? t.finish : currentStepData.actionAr)
                  : (isLastStep ? t.finish : currentStepData.actionEn)
                }
              </span>
              <ArrowRight className={`h-5 w-5 group-hover:translate-x-1 transition-transform ${language === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding