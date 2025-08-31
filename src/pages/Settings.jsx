import React, { useState } from 'react'
import { 
  Globe, 
  Volume2, 
  Bell, 
  Shield, 
  Download, 
  Trash2, 
  Save,
  RefreshCw,
  Database,
  Settings as SettingsIcon,
  Mic,
  Users
} from 'lucide-react'
import { useRube } from '../contexts/RubeContext'
import { storageManager } from '../utils/storageUtils'

const Settings = () => {
  const { settings, language, updateSettings, prospects, callHistory } = useRube()
  const [activeTab, setActiveTab] = useState('general')
  const [storageInfo, setStorageInfo] = useState(null)
  const [isResetting, setIsResetting] = useState(false)

  React.useEffect(() => {
    const info = storageManager.getStorageInfo()
    setStorageInfo(info)
  }, [prospects, callHistory])

  const handleSettingChange = (key, value) => {
    updateSettings({ [key]: value })
  }

  const handleVoiceSettingChange = (key, value) => {
    const newVoiceSettings = {
      ...settings.voiceSettings,
      [key]: value
    }
    updateSettings({ voiceSettings: newVoiceSettings })
  }

  const handleResetData = async () => {
    const confirmed = window.confirm(
      language === 'ar' 
        ? 'هل أنت متأكد من حذف جميع البيانات؟ هذا الإجراء لا يمكن التراجع عنه.'
        : 'Are you sure you want to delete all data? This action cannot be undone.'
    )
    
    if (!confirmed) return
    
    setIsResetting(true)
    try {
      storageManager.clearAllData()
      setTimeout(() => {
        window.location.reload()
      }, 1000)
    } catch (error) {
      console.error('Reset error:', error)
      setIsResetting(false)
    }
  }

  const exportAllData = () => {
    const allData = {
      prospects: storageManager.getProspects(),
      callHistory: storageManager.getCallHistory(),
      generatedVoices: storageManager.getGeneratedVoices(),
      settings: storageManager.getSettings(),
      exportDate: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(allData, null, 2)], { 
      type: 'application/json' 
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `coldqualify-backup-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const tabs = [
    { 
      id: 'general', 
      name: language === 'ar' ? 'عام' : 'General', 
      icon: SettingsIcon 
    },
    { 
      id: 'voice', 
      name: language === 'ar' ? 'الصوت' : 'Voice', 
      icon: Mic 
    },
    { 
      id: 'data', 
      name: language === 'ar' ? 'البيانات' : 'Data', 
      icon: Database 
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {language === 'ar' ? 'الإعدادات' : 'Settings'}
        </h1>
        <p className="text-gray-600">
          {language === 'ar' 
            ? 'تخصيص تفضيلات كولدكواليفاي الخاصة بك' 
            : 'Customize your ColdQualify preferences'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700 border border-primary-200'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  {language === 'ar' ? 'التفضيلات العامة' : 'General Preferences'}
                </h3>
                
                <div className="space-y-6">
                  {/* Language Setting */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Globe className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {language === 'ar' ? 'اللغة' : 'Language'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {language === 'ar' 
                            ? 'اختر لغة واجهة التطبيق' 
                            : 'Choose your app interface language'
                          }
                        </p>
                      </div>
                    </div>
                    <select
                      value={language}
                      onChange={(e) => handleSettingChange('language', e.target.value)}
                      className="input-field min-w-[120px]"
                    >
                      <option value="en">English</option>
                      <option value="ar">العربية</option>
                    </select>
                  </div>

                  {/* Theme Setting */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-5 w-5 rounded bg-gray-400"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {language === 'ar' ? 'المظهر' : 'Theme'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {language === 'ar' 
                            ? 'اختر مظهر التطبيق' 
                            : 'Choose your app appearance'
                          }
                        </p>
                      </div>
                    </div>
                    <select
                      value={settings.theme || 'light'}
                      onChange={(e) => handleSettingChange('theme', e.target.value)}
                      className="input-field min-w-[120px]"
                    >
                      <option value="light">{language === 'ar' ? 'فاتح' : 'Light'}</option>
                      <option value="dark">{language === 'ar' ? 'داكن' : 'Dark'}</option>
                      <option value="system">{language === 'ar' ? 'النظام' : 'System'}</option>
                    </select>
                  </div>

                  {/* Auto Sync Setting */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <RefreshCw className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {language === 'ar' ? 'المزامنة التلقائية' : 'Auto Sync'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {language === 'ar' 
                            ? 'مزامنة البيانات تلقائياً مع الخدمات الخارجية' 
                            : 'Automatically sync data with external services'
                          }
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoSync || false}
                        onChange={(e) => handleSettingChange('autoSync', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  {language === 'ar' ? 'الإشعارات' : 'Notifications'}
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Bell className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {language === 'ar' ? 'إشعارات المكالمات' : 'Call Notifications'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {language === 'ar' 
                            ? 'تلقي إشعارات عند اكتمال المكالمات' 
                            : 'Receive notifications when calls complete'
                          }
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.callNotifications || true}
                        onChange={(e) => handleSettingChange('callNotifications', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {language === 'ar' ? 'إشعارات العملاء الجدد' : 'New Prospect Notifications'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {language === 'ar' 
                            ? 'تلقي إشعارات عند إضافة عملاء جدد' 
                            : 'Get notified when new prospects are added'
                          }
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.prospectNotifications || true}
                        onChange={(e) => handleSettingChange('prospectNotifications', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Voice Settings */}
          {activeTab === 'voice' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  {language === 'ar' ? 'إعدادات الصوت' : 'Voice Settings'}
                </h3>
                
                <div className="space-y-6">
                  {/* Voice Rate */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'ar' ? 'سرعة الكلام' : 'Speech Rate'}
                    </label>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500">
                        {language === 'ar' ? 'بطيء' : 'Slow'}
                      </span>
                      <input
                        type="range"
                        min="0.5"
                        max="1.5"
                        step="0.1"
                        value={settings.voiceSettings?.rate || 0.85}
                        onChange={(e) => handleVoiceSettingChange('rate', parseFloat(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-sm text-gray-500">
                        {language === 'ar' ? 'سريع' : 'Fast'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {language === 'ar' ? 'الحالي:' : 'Current:'} {(settings.voiceSettings?.rate || 0.85).toFixed(1)}
                    </p>
                  </div>

                  {/* Voice Pitch */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'ar' ? 'نبرة الصوت' : 'Voice Pitch'}
                    </label>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500">
                        {language === 'ar' ? 'منخفض' : 'Low'}
                      </span>
                      <input
                        type="range"
                        min="0.5"
                        max="1.5"
                        step="0.1"
                        value={settings.voiceSettings?.pitch || 0.95}
                        onChange={(e) => handleVoiceSettingChange('pitch', parseFloat(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-sm text-gray-500">
                        {language === 'ar' ? 'مرتفع' : 'High'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {language === 'ar' ? 'الحالي:' : 'Current:'} {(settings.voiceSettings?.pitch || 0.95).toFixed(1)}
                    </p>
                  </div>

                  {/* Voice Volume */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'ar' ? 'مستوى الصوت' : 'Volume Level'}
                    </label>
                    <div className="flex items-center space-x-4">
                      <Volume2 className="h-4 w-4 text-gray-400" />
                      <input
                        type="range"
                        min="0.1"
                        max="1.0"
                        step="0.1"
                        value={settings.voiceSettings?.volume || 0.9}
                        onChange={(e) => handleVoiceSettingChange('volume', parseFloat(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="text-sm text-gray-500">
                        {Math.round((settings.voiceSettings?.volume || 0.9) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Test Voice Button */}
                  <div className="pt-4 border-t">
                    <button
                      onClick={() => {
                        if (window.speechSynthesis) {
                          const utterance = new SpeechSynthesisUtterance(
                            language === 'ar' 
                              ? 'مرحباً، هذا اختبار للإعدادات الصوتية الجديدة'
                              : 'Hello, this is a test of your new voice settings'
                          )
                          utterance.rate = settings.voiceSettings?.rate || 0.85
                          utterance.pitch = settings.voiceSettings?.pitch || 0.95
                          utterance.volume = settings.voiceSettings?.volume || 0.9
                          window.speechSynthesis.speak(utterance)
                        }
                      }}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>{language === 'ar' ? 'اختبار الصوت' : 'Test Voice'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Data Management */}
          {activeTab === 'data' && (
            <div className="space-y-6">
              {/* Storage Info */}
              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  {language === 'ar' ? 'معلومات التخزين' : 'Storage Information'}
                </h3>
                
                {storageInfo && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-2xl font-bold text-primary-600">{prospects.length}</p>
                      <p className="text-sm text-gray-600">
                        {language === 'ar' ? 'عملاء محتملون' : 'Prospects'}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{callHistory.length}</p>
                      <p className="text-sm text-gray-600">
                        {language === 'ar' ? 'سجل المكالمات' : 'Call Records'}
                      </p>
                    </div>
                  </div>
                )}
                
                <div className="mt-4">
                  <p className="text-sm text-gray-600">
                    {language === 'ar' 
                      ? `إجمالي التخزين المستخدم: ${storageInfo?.total?.sizeKB || '0'} KB`
                      : `Total storage used: ${storageInfo?.total?.sizeKB || '0'} KB`
                    }
                  </p>
                </div>
              </div>

              {/* Data Actions */}
              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  {language === 'ar' ? 'إجراءات البيانات' : 'Data Actions'}
                </h3>
                
                <div className="space-y-4">
                  <button
                    onClick={exportAllData}
                    className="btn-secondary w-full flex items-center justify-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {language === 'ar' ? 'تصدير جميع البيانات' : 'Export All Data'}
                    </span>
                  </button>
                  
                  <button
                    onClick={handleResetData}
                    disabled={isResetting}
                    className="btn-danger w-full flex items-center justify-center space-x-2"
                  >
                    {isResetting ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>
                          {language === 'ar' ? 'جاري إعادة التعيين...' : 'Resetting...'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Trash2 className="h-4 w-4" />
                        <span>
                          {language === 'ar' ? 'حذف جميع البيانات' : 'Delete All Data'}
                        </span>
                      </>
                    )}
                  </button>
                </div>
                
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <Shield className="h-4 w-4 inline mr-2" />
                    {language === 'ar' 
                      ? 'تأكد من تصدير بياناتك قبل حذفها. هذا الإجراء لا يمكن التراجع عنه.'
                      : 'Make sure to export your data before deleting it. This action cannot be undone.'
                    }
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings