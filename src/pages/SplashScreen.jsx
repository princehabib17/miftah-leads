import React, { useState, useEffect } from 'react'
import { Globe, Zap, Users, BarChart3 } from 'lucide-react'

const SplashScreen = ({ onComplete, language = 'en' }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  const features = [
    {
      icon: Globe,
      titleEn: 'Global Reach',
      titleAr: 'وصول عالمي',
      descEn: 'Connect with prospects worldwide',
      descAr: 'تواصل مع العملاء المحتملين حول العالم'
    },
    {
      icon: Zap,
      titleEn: 'AI-Powered',
      titleAr: 'مدعوم بالذكاء الاصطناعي',
      descEn: 'Smart voice generation technology',
      descAr: 'تقنية توليد الصوت الذكية'
    },
    {
      icon: Users,
      titleEn: 'Lead Management',
      titleAr: 'إدارة العملاء المحتملين',
      descEn: 'Organize and track your prospects',
      descAr: 'نظم وتتبع عملائك المحتملين'
    },
    {
      icon: BarChart3,
      titleEn: 'Analytics',
      titleAr: 'التحليلات',
      descEn: 'Data-driven insights for growth',
      descAr: 'رؤى مدفوعة بالبيانات للنمو'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(timer)
  }, [onComplete])

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % features.length)
    }, 1200)

    return () => clearInterval(stepTimer)
  }, [features.length])

  const currentFeature = features[currentStep]
  const Icon = currentFeature.icon

  return (
    <div 
      className={`fixed inset-0 z-50 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 flex flex-col items-center justify-center ${language === 'ar' ? 'arabic-text' : ''}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,theme(colors.white/10)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,theme(colors.white/5)_0%,transparent_50%)]" />
      </div>

      <div className="relative z-10 text-center mobile-padding max-w-md mx-auto">
        {/* Logo Animation */}
        <div className="mb-12 animate-bounce-in">
          <div className="relative inline-block">
            <Globe className="h-20 w-20 sm:h-24 sm:w-24 text-white mx-auto animate-pulse-glow" />
            <div className="absolute -inset-4 rounded-full bg-white/10 animate-pulse" />
          </div>
        </div>

        {/* App Name */}
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 animate-fade-in">
          {language === 'ar' ? 'مفتاح ليدز' : 'Miftah Leads'}
        </h1>

        {/* Tagline */}
        <p className="text-white/90 text-lg sm:text-xl mb-12 animate-slide-up">
          {language === 'ar' 
            ? 'منصة المكالمات الباردة المدعومة بالذكاء الاصطناعي'
            : 'AI-Powered Cold Calling Platform'
          }
        </p>

        {/* Feature Animation */}
        <div className="mb-12 h-24 flex items-center justify-center">
          <div key={currentStep} className="text-center animate-bounce-in">
            <Icon className="h-12 w-12 text-white mx-auto mb-3" />
            <h3 className="text-white font-semibold text-lg mb-1">
              {language === 'ar' ? currentFeature.titleAr : currentFeature.titleEn}
            </h3>
            <p className="text-white/80 text-sm">
              {language === 'ar' ? currentFeature.descAr : currentFeature.descEn}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-xs mx-auto">
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-white h-full transition-all duration-100 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white/70 text-sm mt-3">
            {language === 'ar' ? 'جاري التحميل...' : 'Loading...'}
          </p>
        </div>

        {/* Feature Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {features.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentStep ? 'bg-white' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default SplashScreen