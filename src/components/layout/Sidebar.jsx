import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Users, 
  Phone, 
  Settings, 
  BarChart3, 
  Workflow,
  Globe,
  Mic,
  Search,
  Database,
  Zap
} from 'lucide-react'

const Sidebar = ({ open, setOpen, language }) => {
  const location = useLocation()
  
  const navigation = [
    { name: language === 'ar' ? 'الرئيسية' : 'Dashboard', href: '/', icon: Home },
    { name: language === 'ar' ? 'العملاء المحتملون' : 'Leads', href: '/leads', icon: Users },
    { name: language === 'ar' ? 'اكتشاف العملاء' : 'Lead Discovery', href: '/lead-discovery', icon: Search },
    { name: language === 'ar' ? 'المكالمات الصوتية' : 'Voice Agents', href: '/voice-agents', icon: Mic },
    { name: language === 'ar' ? 'المكالمات المتقدمة' : 'Enhanced Voice', href: '/voice-agents-enhanced', icon: Zap },
    { name: language === 'ar' ? 'منشئ المنطق' : 'Logic Builder', href: '/logic-builder', icon: Workflow },
    { name: language === 'ar' ? 'التحليلات' : 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: language === 'ar' ? 'الإعدادات' : 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <>
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setOpen(false)} />
        <div className={`fixed inset-y-0 ${language === 'ar' ? 'right-0' : 'left-0'} flex w-64 flex-col bg-white`}>
          <div className="flex h-16 items-center justify-between px-4">
            <div className="flex items-center">
              <Globe className="h-8 w-8 text-primary-600" />
              <span className={`${language === 'ar' ? 'mr-2' : 'ml-2'} text-xl font-bold text-gradient`}>
                {language === 'ar' ? 'مفتاح ليدز' : 'Miftah Leads'}
              </span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <span className="sr-only">Close sidebar</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`sidebar-item ${isActive ? 'active animate-bounce-in' : ''} transform hover:scale-105 transition-all duration-200 group`}
                  onClick={() => setOpen(false)}
                >
                  <item.icon className={`${language === 'ar' ? 'ml-3' : 'mr-3'} h-5 w-5 group-hover:animate-pulse`} />
                  <span className="group-hover:translate-x-1 transition-transform duration-200">{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className={`hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col ${language === 'ar' ? 'lg:right-0' : 'lg:left-0'}`}>
        <div className={`flex min-h-0 flex-1 flex-col bg-white ${language === 'ar' ? 'border-l' : 'border-r'} border-gray-200`}>
          <div className="flex h-16 items-center px-4">
            <div className="flex items-center">
              <Globe className="h-8 w-8 text-primary-600" />
              <span className={`${language === 'ar' ? 'mr-2' : 'ml-2'} text-xl font-bold text-gradient`}>
                {language === 'ar' ? 'مفتاح ليدز' : 'Miftah Leads'}
              </span>
            </div>
          </div>
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`sidebar-item ${isActive ? 'active animate-bounce-in' : ''} transform hover:scale-105 transition-all duration-200 group`}
                >
                  <item.icon className={`${language === 'ar' ? 'ml-3' : 'mr-3'} h-5 w-5 group-hover:animate-pulse`} />
                  <span className="group-hover:translate-x-1 transition-transform duration-200">{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
    </>
  )
}

export default Sidebar
