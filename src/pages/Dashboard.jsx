import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Users, 
  Phone, 
  TrendingUp, 
  Clock, 
  Play, 
  Plus,
  Globe,
  Mic,
  BarChart3,
  ArrowRight,
  Zap,
  Target,
  Award
} from 'lucide-react'
import { useRube } from '../contexts/RubeContext'

const Dashboard = () => {
  const { prospects, callHistory, language } = useRube()

  const stats = [
    {
      name: language === 'ar' ? 'إجمالي العملاء المحتملين' : 'Total Prospects',
      value: prospects.length,
      change: '+12%',
      changeType: 'positive',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      bgPattern: 'bg-blue-50'
    },
    {
      name: language === 'ar' ? 'المكالمات اليوم' : 'Calls Today',
      value: callHistory.filter(call => {
        const today = new Date().toDateString()
        return new Date(call.timestamp).toDateString() === today
      }).length,
      change: '+23%',
      changeType: 'positive',
      icon: Phone,
      color: 'from-emerald-500 to-emerald-600',
      bgPattern: 'bg-emerald-50'
    },
    {
      name: language === 'ar' ? 'معدل النجاح' : 'Success Rate',
      value: '68%',
      change: '+8.1%',
      changeType: 'positive',
      icon: Target,
      color: 'from-purple-500 to-purple-600',
      bgPattern: 'bg-purple-50'
    },
    {
      name: language === 'ar' ? 'متوسط وقت المكالمة' : 'Avg Call Time',
      value: '3.2m',
      change: '+0.7m',
      changeType: 'positive',
      icon: Clock,
      color: 'from-orange-500 to-orange-600',
      bgPattern: 'bg-orange-50'
    }
  ]

  const quickActions = [
    {
      title: language === 'ar' ? 'إضافة عميل محتمل جديد' : 'Add New Lead',
      desc: language === 'ar' ? 'ابدأ بإضافة عملائك المحتملين' : 'Start building your prospect list',
      icon: Plus,
      color: 'from-blue-500 to-purple-600',
      route: '/leads',
      cta: language === 'ar' ? 'إضافة الآن' : 'Add Now'
    },
    {
      title: language === 'ar' ? 'بدء مكالمة صوتية' : 'Start Voice Call',
      desc: language === 'ar' ? 'استخدم الذكاء الاصطناعي لمكالماتك' : 'Use AI-powered voice calling',
      icon: Mic,
      color: 'from-green-500 to-emerald-600',
      route: '/voice-agents',
      cta: language === 'ar' ? 'ابدأ المكالمة' : 'Start Calling'
    },
    {
      title: language === 'ar' ? 'عرض التحليلات' : 'View Analytics',
      desc: language === 'ar' ? 'تتبع أداءك وحسن نتائجك' : 'Track performance and optimize results',
      icon: BarChart3,
      color: 'from-purple-500 to-pink-600',
      route: '/analytics',
      cta: language === 'ar' ? 'عرض التقارير' : 'View Reports'
    }
  ]

  const recentActivity = [
    {
      type: 'call',
      prospect: 'Ahmed Al-Rashid',
      company: 'Dubai Tech Solutions',
      status: 'successful',
      time: '2 hours ago'
    },
    {
      type: 'lead',
      prospect: 'Sarah Johnson',
      company: 'Abu Dhabi Innovations', 
      status: 'added',
      time: '4 hours ago'
    },
    {
      type: 'call',
      prospect: 'Mohammed Al-Zahra',
      company: 'Riyadh Digital',
      status: 'callback',
      time: '6 hours ago'
    }
  ]

  const text = {
    welcome: language === 'ar' ? 'مرحباً بك في مفتاح ليدز' : 'Welcome to Miftah Leads',
    subtitle: language === 'ar' ? 'جاهز لتحويل عملائك المحتملين إلى صفقات ناجحة؟' : 'Ready to convert your prospects into successful deals?',
    quickActions: language === 'ar' ? 'الإجراءات السريعة' : 'Quick Actions',
    recentActivity: language === 'ar' ? 'النشاط الأخير' : 'Recent Activity',
    viewAll: language === 'ar' ? 'عرض الكل' : 'View All',
    successful: language === 'ar' ? 'ناجح' : 'Successful',
    added: language === 'ar' ? 'مضاف' : 'Added',
    callback: language === 'ar' ? 'معاودة الاتصال' : 'Callback'
  }

  return (
    <div className={`space-y-8 animate-fade-in ${language === 'ar' ? 'arabic-text' : ''}`}>
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
        
        <div className="relative z-10">
          <div className="flex items-center mb-4 animate-bounce-in">
            <Award className="h-8 w-8 mr-3 animate-pulse-glow" />
            <h1 className="text-3xl font-bold">{text.welcome}</h1>
          </div>
          <p className="text-xl text-white/90 mb-8 animate-slide-up">
            {text.subtitle}
          </p>
          
          {/* CTA Button */}
          <Link
            to="/leads"
            className="inline-flex items-center bg-white text-purple-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/90 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg group"
          >
            <Zap className="h-6 w-6 mr-3 group-hover:animate-pulse" />
            {language === 'ar' ? 'ابدأ الآن' : 'Get Started'}
            <ArrowRight className={`h-5 w-5 ${language === 'ar' ? 'mr-2 rotate-180 group-hover:-translate-x-1' : 'ml-2 group-hover:translate-x-1'} transition-transform`} />
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div 
              key={index} 
              className={`${stat.bgPattern} rounded-2xl p-6 border border-white/20 hover:shadow-soft transition-all duration-300 transform hover:-translate-y-1 animate-slide-up group`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <div className={`inline-flex items-center text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className={`h-4 w-4 mr-1 ${stat.changeType === 'negative' ? 'rotate-180' : ''}`} />
                    {stat.change}
                  </div>
                </div>
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <Zap className="h-6 w-6 mr-3 text-purple-600" />
          {text.quickActions}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <Link
                key={index}
                to={action.route}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm border border-gray-200 hover:shadow-soft transition-all duration-300 transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${action.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {action.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {action.desc}
                  </p>
                  
                  <div className="flex items-center text-purple-600 font-medium group-hover:translate-x-2 transition-transform">
                    {action.cta}
                    <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Clock className="h-6 w-6 mr-3 text-blue-600" />
            {text.recentActivity}
          </h2>
          <Link 
            to="/analytics" 
            className="text-purple-600 hover:text-purple-700 font-medium flex items-center group"
          >
            {text.viewAll}
            <ArrowRight className={`h-4 w-4 ${language === 'ar' ? 'mr-2 rotate-180 group-hover:-translate-x-1' : 'ml-2 group-hover:translate-x-1'} transition-transform`} />
          </Link>
        </div>
        
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
            >
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'call' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                } group-hover:scale-110 transition-transform`}>
                  {activity.type === 'call' ? <Phone className="h-4 w-4" /> : <Users className="h-4 w-4" />}
                </div>
                
                <div className={`${language === 'ar' ? 'mr-4' : 'ml-4'}`}>
                  <p className="font-medium text-gray-900">{activity.prospect}</p>
                  <p className="text-sm text-gray-500">{activity.company}</p>
                </div>
              </div>
              
              <div className={`text-${language === 'ar' ? 'left' : 'right'}`}>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  activity.status === 'successful' ? 'bg-green-100 text-green-800' :
                  activity.status === 'added' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {text[activity.status]}
                </span>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard