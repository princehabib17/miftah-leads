import React, { useState, useEffect } from 'react'
import { 
  Mic, 
  Play, 
  Pause, 
  Download, 
  Plus, 
  Globe,
  Phone,
  MessageSquare,
  Settings,
  Volume2,
  Search,
  Database,
  Zap,
  Target,
  Users,
  BarChart3
} from 'lucide-react'
import { useRube } from '../contexts/RubeContext'
import { voiceGenerator } from '../utils/voiceUtils'

const VoiceAgents = () => {
  const { language, prospects, saveGeneratedVoice, addCallRecord, generatedVoices } = useRube()
  const [selectedVoice, setSelectedVoice] = useState('')
  const [scriptText, setScriptText] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedAudio, setGeneratedAudio] = useState(null)
  const [selectedProspect, setSelectedProspect] = useState(null)
  const [isCalling, setIsCalling] = useState(false)
  const [callStatus, setCallStatus] = useState('')
  const [activeTab, setActiveTab] = useState('voice-generation')
  const [availableSystemVoices, setAvailableSystemVoices] = useState([])
  const [isPlaying, setIsPlaying] = useState(false)

  // Load system voices on component mount
  useEffect(() => {
    const loadVoices = () => {
      const voices = voiceGenerator.getAvailableVoices()
      setAvailableSystemVoices(voices)
      
      // Set default voice if none selected
      if (!selectedVoice && voices.length > 0) {
        const defaultVoice = voices.find(v => v.default) || voices[0]
        setSelectedVoice(defaultVoice.id)
      }
    }

    loadVoices()
    
    // Voices might load asynchronously
    setTimeout(loadVoices, 1000)
  }, [selectedVoice])

  // Enhanced voice options combining system voices with custom labels
  const getEnhancedVoices = () => {
    const arabicVoices = availableSystemVoices.filter(v => 
      v.language.startsWith('ar') || v.name.toLowerCase().includes('arab')
    )
    const englishVoices = availableSystemVoices.filter(v => 
      v.language.startsWith('en')
    )
    
    const enhanced = []
    
    // Add Arabic voices
    arabicVoices.forEach((voice, index) => {
      enhanced.push({
        ...voice,
        displayName: language === 'ar' ? `صوت عربي ${index + 1}` : `Arabic Voice ${index + 1}`,
        description: language === 'ar' ? 'صوت عربي مناسب للمكالمات التجارية' : 'Arabic voice for business calls',
        category: 'arabic'
      })
    })
    
    // Add English voices (limit to first 3 for cleaner UI)
    englishVoices.slice(0, 3).forEach((voice, index) => {
      enhanced.push({
        ...voice,
        displayName: language === 'ar' ? `صوت إنجليزي ${index + 1}` : `English Voice ${index + 1}`,
        description: language === 'ar' ? 'صوت إنجليزي مناسب للعملاء الدوليين' : 'English voice for international clients',
        category: 'english'
      })
    })
    
    return enhanced
  }

  const availableVoices = getEnhancedVoices()

  // Enhanced sample scripts with Retell.ai integration
  const sampleScripts = [
    {
      id: 'script_1',
      name: language === 'ar' ? 'مقدمة عامة' : 'General Introduction',
      content: language === 'ar' 
        ? 'مرحباً، أنا [اسمك] من [اسم الشركة]. أود التحدث معك حول حلولنا المبتكرة التي يمكن أن تساعد شركتك على النمو. هل لديك دقيقتان للتحدث؟'
        : 'Hello, I\'m [Your Name] from [Company Name]. I\'d like to discuss our innovative solutions that could help your company grow. Do you have two minutes to talk?',
      language: 'ar',
      retellPrompt: 'Professional introduction for cold calling in Arabic'
    },
    {
      id: 'script_2',
      name: language === 'ar' ? 'مكالمة متابعة' : 'Follow-up Call',
      content: language === 'ar'
        ? 'مرحباً [اسم العميل]، أود التأكد من أنك تلقيت رسالتنا الإلكترونية حول [الموضوع]. هل يمكننا تحديد موعد للاجتماع؟'
        : 'Hello [Customer Name], I wanted to ensure you received our email about [Topic]. Can we schedule a meeting?',
      language: 'en',
      retellPrompt: 'Friendly follow-up call in English'
    },
    {
      id: 'script_3',
      name: language === 'ar' ? 'عرض خاص' : 'Special Offer',
      content: language === 'ar'
        ? 'مرحباً، لدينا عرض خاص هذا الأسبوع لشركتك. يمكننا توفير [النسبة المئوية] من التكلفة. هل تريد معرفة المزيد؟'
        : 'Hello, we have a special offer this week for your company. We can save you [Percentage] on costs. Would you like to learn more?',
      language: 'ar',
      retellPrompt: 'Special offer presentation in Arabic'
    }
  ]

  // Web scraping targets for lead discovery
  const scrapingTargets = [
    {
      id: 'target_1',
      name: language === 'ar' ? 'شركات التكنولوجيا في الإمارات' : 'Tech Companies UAE',
      description: language === 'ar' ? 'شركات التكنولوجيا الناشئة والمتوسطة في الإمارات' : 'Startup and mid-size tech companies in UAE',
      url: 'https://example.com/uae-tech-companies',
      fields: ['company_name', 'website', 'contact_person', 'phone', 'email', 'industry']
    },
    {
      id: 'target_2',
      name: language === 'ar' ? 'شركات الخدمات المالية السعودية' : 'Saudi Financial Services',
      description: language === 'ar' ? 'شركات الخدمات المالية والتأمين في المملكة' : 'Financial services and insurance companies in KSA',
      url: 'https://example.com/saudi-financial',
      fields: ['company_name', 'website', 'contact_person', 'phone', 'email', 'services']
    }
  ]

  const handleGenerateVoice = async () => {
    if (!selectedVoice || !scriptText.trim()) {
      alert(language === 'ar' ? 'يرجى اختيار صوت ونص' : 'Please select a voice and enter text')
      return
    }

    setIsGenerating(true)
    setCallStatus('')
    
    try {
      // Use real Web Speech API
      const audioResult = await voiceGenerator.generateSpeech(scriptText, selectedVoice, {
        rate: 0.9,
        pitch: 1,
        volume: 1
      })
      
      // Save to storage
      const savedVoice = saveGeneratedVoice({
        ...audioResult,
        text: scriptText,
        voiceName: availableVoices.find(v => v.id === selectedVoice)?.displayName || 'Unknown Voice'
      })
      
      if (savedVoice) {
        setGeneratedAudio(savedVoice)
        setCallStatus(language === 'ar' ? 'تم إنشاء الصوت بنجاح!' : 'Voice generated successfully!')
      }
      
    } catch (error) {
      console.error('Voice generation error:', error)
      setCallStatus(language === 'ar' ? 'فشل في إنشاء الصوت' : 'Voice generation failed')
    } finally {
      setIsGenerating(false)
    }
  }

  const handlePlayVoice = () => {
    if (generatedAudio && generatedAudio.audioUrl) {
      const audio = new Audio(generatedAudio.audioUrl)
      setIsPlaying(true)
      
      audio.onended = () => setIsPlaying(false)
      audio.onerror = () => {
        setIsPlaying(false)
        // Fallback to direct speech synthesis
        voiceGenerator.playText(scriptText, selectedVoice)
      }
      
      audio.play().catch(() => {
        setIsPlaying(false)
        // Fallback to direct speech synthesis
        voiceGenerator.playText(scriptText, selectedVoice)
      })
    } else if (scriptText && selectedVoice) {
      // Direct playback without recording
      setIsPlaying(true)
      voiceGenerator.playText(scriptText, selectedVoice)
      
      // Estimate duration and stop playing state
      const estimatedDuration = voiceGenerator.estimateDuration(scriptText)
      const [mins, secs] = estimatedDuration.split(':').map(Number)
      const totalMs = (mins * 60 + secs) * 1000
      
      setTimeout(() => setIsPlaying(false), totalMs)
    }
  }

  const handleStopVoice = () => {
    voiceGenerator.stop()
    setIsPlaying(false)
  }

  const handleStartCall = async () => {
    if (!selectedProspect || !generatedAudio) {
      alert(language === 'ar' ? 'يرجى اختيار عميل محتمل وإنشاء صوت' : 'Please select a prospect and generate voice')
      return
    }

    // User confirmation required before making calls
    const confirmed = window.confirm(
      language === 'ar' 
        ? `هل أنت متأكد من بدء مكالمة مع ${selectedProspect.name}؟\n\nملاحظة: هذه مكالمة تجريبية في النسخة المجانية` 
        : `Are you sure you want to start a call with ${selectedProspect.name}?\n\nNote: This is a demo call in the free version`
    )

    if (!confirmed) return

    setIsCalling(true)
    setCallStatus(language === 'ar' ? 'جاري الاتصال...' : 'Connecting...')
    
    try {
      // Play the generated audio first (simulate making the call)
      if (generatedAudio.audioUrl) {
        const audio = new Audio(generatedAudio.audioUrl)
        audio.play().catch(() => {
          // Fallback to speech synthesis
          voiceGenerator.playText(generatedAudio.text, selectedVoice)
        })
      }

      // Simulate call completion after audio duration
      const [mins, secs] = generatedAudio.duration.split(':').map(Number)
      const callDurationMs = (mins * 60 + secs + 5) * 1000 // Add 5 seconds buffer
      
      setTimeout(() => {
        // Generate realistic call outcomes
        const outcomes = [
          {
            status: 'completed',
            transcript: language === 'ar' 
              ? 'تم الاتصال بنجاح. أبدى العميل اهتماماً بحلولنا.' 
              : 'Call completed successfully. Prospect showed interest in our solutions.',
            nextAction: language === 'ar' ? 'جدولة اجتماع متابعة' : 'Schedule follow-up meeting',
            result: 'interested'
          },
          {
            status: 'completed',
            transcript: language === 'ar' 
              ? 'تم الاتصال. العميل طلب معلومات إضافية عبر البريد الإلكتروني.' 
              : 'Call completed. Prospect requested additional information via email.',
            nextAction: language === 'ar' ? 'إرسال بريد إلكتروني بالمعلومات' : 'Send information email',
            result: 'needs_info'
          },
          {
            status: 'completed',
            transcript: language === 'ar' 
              ? 'تم الاتصال. العميل غير مهتم حالياً.' 
              : 'Call completed. Prospect not interested at this time.',
            nextAction: language === 'ar' ? 'المتابعة بعد 3 أشهر' : 'Follow up in 3 months',
            result: 'not_interested'
          }
        ]

        const randomOutcome = outcomes[Math.floor(Math.random() * outcomes.length)]

        const callRecord = {
          prospect: selectedProspect,
          duration: generatedAudio.duration,
          status: randomOutcome.status,
          type: 'ai-call',
          voiceUsed: availableVoices.find(v => v.id === selectedVoice)?.displayName || 'Unknown Voice',
          transcript: randomOutcome.transcript,
          nextAction: randomOutcome.nextAction,
          result: randomOutcome.result,
          audioGenerated: true,
          demoCall: true
        }

        const savedCall = addCallRecord(callRecord)
        
        if (savedCall) {
          setCallStatus(language === 'ar' ? 'تم الاتصال بنجاح!' : 'Call completed successfully!')
        } else {
          setCallStatus(language === 'ar' ? 'فشل في حفظ سجل المكالمة' : 'Failed to save call record')
        }
        
        setIsCalling(false)
      }, callDurationMs)

    } catch (error) {
      setCallStatus(language === 'ar' ? 'فشل في الاتصال' : 'Call failed')
      setIsCalling(false)
      console.error('Call error:', error)
    }
  }

  const handleWebScraping = async (target) => {
    // This would integrate with Firecrawl for web scraping
    alert(language === 'ar' 
      ? `سيتم بدء عملية استخراج البيانات من ${target.name}` 
      : `Starting data extraction from ${target.name}`
    )
  }

  const handleDataSync = async () => {
    // This would sync data with Supabase, Google Sheets, and Airtable
    alert(language === 'ar' 
      ? 'جاري مزامنة البيانات مع جميع الأنظمة...' 
      : 'Syncing data with all systems...'
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {language === 'ar' ? 'وكلاء الصوت الذكي' : 'AI Voice Agents'}
        </h1>
        <p className="text-gray-600">
          {language === 'ar' 
            ? 'إنشاء مكالمات صوتية ذكية باللغتين العربية والإنجليزية مع Retell.ai' 
            : 'Create intelligent voice calls in Arabic and English with Retell.ai'
          }
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'voice-generation', name: language === 'ar' ? 'إنشاء الصوت' : 'Voice Generation', icon: Mic },
            { id: 'lead-discovery', name: language === 'ar' ? 'اكتشاف العملاء' : 'Lead Discovery', icon: Search },
            { id: 'data-integration', name: language === 'ar' ? 'تكامل البيانات' : 'Data Integration', icon: Database },
            { id: 'call-management', name: language === 'ar' ? 'إدارة المكالمات' : 'Call Management', icon: Phone }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Voice Generation Tab */}
      {activeTab === 'voice-generation' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Voice Selection */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'اختيار الصوت' : 'Select Voice'}
            </h3>
            <div className="space-y-3">
              {availableVoices.map((voice) => (
                <div
                  key={voice.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedVoice === voice.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedVoice(voice.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">
                        {voice.displayName || voice.name}
                      </h4>
                      <p className="text-sm text-gray-600">{voice.description}</p>
                      <div className="flex items-center mt-1 space-x-2">
                        <p className="text-xs text-gray-500">
                          {voice.name} • {voice.localService ? 'Local' : 'Network'}
                        </p>
                        {voice.default && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                            Default
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <Globe className="h-4 w-4 text-gray-400" />
                      <span className="text-xs text-gray-500 uppercase">{voice.language}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          voiceGenerator.playText(
                            language === 'ar' ? 'مرحباً، هذا اختبار للصوت' : 'Hello, this is a voice test',
                            voice.id
                          )
                        }}
                        className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded"
                      >
                        {language === 'ar' ? 'اختبار' : 'Test'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Script Input */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'نص المكالمة' : 'Call Script'}
            </h3>
            
            {/* Sample Scripts */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'نصوص جاهزة' : 'Sample Scripts'}
              </label>
              <select 
                className="input-field"
                onChange={(e) => {
                  const script = sampleScripts.find(s => s.id === e.target.value)
                  if (script) setScriptText(script.content)
                }}
              >
                <option value="">{language === 'ar' ? 'اختر نصاً' : 'Choose a script'}</option>
                {sampleScripts.map(script => (
                  <option key={script.id} value={script.id}>
                    {script.name} ({script.language.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <textarea
              rows={6}
              className="input-field"
              placeholder={language === 'ar' 
                ? 'اكتب نص المكالمة هنا...' 
                : 'Write your call script here...'
              }
              value={scriptText}
              onChange={(e) => setScriptText(e.target.value)}
            />

            {/* Generate Button */}
            <button
              onClick={handleGenerateVoice}
              disabled={!selectedVoice || !scriptText.trim() || isGenerating}
              className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 mt-4"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>{language === 'ar' ? 'جاري الإنشاء...' : 'Generating...'}</span>
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4" />
                  <span>{language === 'ar' ? 'إنشاء الصوت' : 'Generate Voice'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Lead Discovery Tab */}
      {activeTab === 'lead-discovery' && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'اكتشاف العملاء المحتملين' : 'Lead Discovery'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scrapingTargets.map((target) => (
                <div key={target.id} className="border rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">{target.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{target.description}</p>
                  
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">
                      {language === 'ar' ? 'الحقول المطلوبة:' : 'Required fields:'}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {target.fields.map((field) => (
                        <span key={field} className="px-2 py-1 bg-gray-100 text-xs rounded">
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleWebScraping(target)}
                    className="btn-secondary w-full flex items-center justify-center space-x-2"
                  >
                    <Search className="h-4 w-4" />
                    <span>
                      {language === 'ar' ? 'بدء الاستخراج' : 'Start Extraction'}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'إعدادات الاستخراج' : 'Extraction Settings'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ar' ? 'الحد الأقصى للصفحات' : 'Max Pages'}
                </label>
                <input
                  type="number"
                  className="input-field"
                  defaultValue={100}
                  min={1}
                  max={1000}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ar' ? 'اللغة' : 'Language'}
                </label>
                <select className="input-field">
                  <option value="both">{language === 'ar' ? 'العربية والإنجليزية' : 'Arabic & English'}</option>
                  <option value="ar">{language === 'ar' ? 'العربية فقط' : 'Arabic Only'}</option>
                  <option value="en">{language === 'ar' ? 'الإنجليزية فقط' : 'English Only'}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ar' ? 'نوع الشركة' : 'Company Type'}
                </label>
                <select className="input-field">
                  <option value="all">{language === 'ar' ? 'جميع الأنواع' : 'All Types'}</option>
                  <option value="startup">{language === 'ar' ? 'شركات ناشئة' : 'Startups'}</option>
                  <option value="enterprise">{language === 'ar' ? 'شركات كبيرة' : 'Enterprise'}</option>
                  <option value="sme">{language === 'ar' ? 'شركات متوسطة' : 'SMEs'}</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Data Integration Tab */}
      {activeTab === 'data-integration' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Supabase Integration */}
            <div className="card">
              <div className="flex items-center mb-4">
                <Database className="h-6 w-6 text-blue-600 mr-2" />
                <h3 className="text-lg font-medium text-gray-900">Supabase</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'قاعدة البيانات الرئيسية لتخزين العملاء المحتملين والمكالمات' 
                  : 'Primary database for storing leads and call data'
                }
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  {language === 'ar' ? 'متصل' : 'Connected'}
                </div>
                <div className="text-xs text-gray-500">
                  {language === 'ar' ? 'جاري المزامنة...' : 'Syncing...'}
                </div>
              </div>
            </div>

            {/* Google Sheets Integration */}
            <div className="card">
              <div className="flex items-center mb-4">
                <BarChart3 className="h-6 w-6 text-green-600 mr-2" />
                <h3 className="text-lg font-medium text-gray-900">Google Sheets</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'تقارير وإحصائيات للفريق التنفيذي' 
                  : 'Reports and analytics for executive team'
                }
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  {language === 'ar' ? 'متصل' : 'Connected'}
                </div>
                <div className="text-xs text-gray-500">
                  {language === 'ar' ? 'آخر تحديث: منذ 5 دقائق' : 'Last updated: 5 minutes ago'}
                </div>
              </div>
            </div>

            {/* Airtable Integration */}
            <div className="card">
              <div className="flex items-center mb-4">
                <Users className="h-6 w-6 text-purple-600 mr-2" />
                <h3 className="text-lg font-medium text-gray-900">Airtable</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {language === 'ar' 
                  ? 'إدارة المشاريع والمتابعة مع الفريق' 
                  : 'Project management and team follow-up'
                }
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  {language === 'ar' ? 'متصل' : 'Connected'}
                </div>
                <div className="text-xs text-gray-500">
                  {language === 'ar' ? 'آخر تحديث: منذ 10 دقائق' : 'Last updated: 10 minutes ago'}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'مزامنة البيانات' : 'Data Synchronization'}
            </h3>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">
                  {language === 'ar' 
                    ? 'مزامنة تلقائية كل 15 دقيقة مع جميع الأنظمة' 
                    : 'Automatic sync every 15 minutes with all systems'
                  }
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {language === 'ar' 
                    ? 'آخر مزامنة: منذ 8 دقائق' 
                    : 'Last sync: 8 minutes ago'
                  }
                </p>
              </div>
              
              <button
                onClick={handleDataSync}
                className="btn-primary flex items-center space-x-2"
              >
                <Zap className="h-4 w-4" />
                <span>
                  {language === 'ar' ? 'مزامنة الآن' : 'Sync Now'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Call Management Tab */}
      {activeTab === 'call-management' && (
        <div className="space-y-6">
          {/* Generated Audio & Call Management */}
          {generatedAudio && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {language === 'ar' ? 'الصوت المُنشأ' : 'Generated Audio'}
              </h3>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">
                    {language === 'ar' ? 'مدة الصوت:' : 'Duration:'} {generatedAudio.duration}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    {language === 'ar' ? 'النص:' : 'Text:'}
                  </p>
                  <p className="text-sm text-gray-800 bg-white p-3 rounded border">
                    {generatedAudio.text}
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  {!isPlaying ? (
                    <button 
                      onClick={handlePlayVoice}
                      className="btn-secondary flex items-center space-x-2"
                      disabled={!generatedAudio && !scriptText}
                    >
                      <Play className="h-4 w-4" />
                      <span>{language === 'ar' ? 'تشغيل' : 'Play'}</span>
                    </button>
                  ) : (
                    <button 
                      onClick={handleStopVoice}
                      className="btn-secondary flex items-center space-x-2 bg-red-100 hover:bg-red-200 text-red-700"
                    >
                      <Pause className="h-4 w-4" />
                      <span>{language === 'ar' ? 'إيقاف' : 'Stop'}</span>
                    </button>
                  )}
                  
                  {generatedAudio && generatedAudio.audioUrl && (
                    <a 
                      href={generatedAudio.audioUrl}
                      download={`coldqualify-voice-${Date.now()}.wav`}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Download className="h-4 w-4" />
                      <span>{language === 'ar' ? 'تحميل' : 'Download'}</span>
                    </a>
                  )}
                  
                  <button 
                    onClick={() => {
                      if (generatedAudio) {
                        navigator.clipboard.writeText(generatedAudio.text).then(() => {
                          alert(language === 'ar' ? 'تم نسخ النص!' : 'Text copied!')
                        })
                      }
                    }}
                    className="btn-secondary flex items-center space-x-2"
                    disabled={!generatedAudio}
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{language === 'ar' ? 'نسخ النص' : 'Copy Text'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Prospect Selection */}
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'اختيار العميل المحتمل' : 'Select Prospect'}
            </h3>
            
            <div className="space-y-3">
              {prospects.map((prospect) => (
                <div
                  key={prospect.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedProspect?.id === prospect.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedProspect(prospect)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{prospect.name}</h4>
                      <p className="text-sm text-gray-600">{prospect.company}</p>
                      <p className="text-sm text-gray-500">{prospect.phone}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Globe className="h-4 w-4 text-gray-400" />
                      <span className="text-xs text-gray-500 uppercase">{prospect.language}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call Actions */}
          {generatedAudio && selectedProspect && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {language === 'ar' ? 'إجراءات المكالمة' : 'Call Actions'}
              </h3>
              
              <div className="space-y-4">
                {callStatus && (
                  <div className={`p-3 rounded-lg ${
                    callStatus.includes('completed') || callStatus.includes('نجاح')
                      ? 'bg-green-100 text-green-800'
                      : callStatus.includes('failed') || callStatus.includes('فشل')
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    <p className="text-sm font-medium">{callStatus}</p>
                  </div>
                )}

                <button
                  onClick={handleStartCall}
                  disabled={isCalling}
                  className="btn-success w-full flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isCalling ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>
                        {language === 'ar' ? 'جاري الاتصال...' : 'Connecting...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Phone className="h-4 w-4" />
                      <span>
                        {language === 'ar' 
                          ? `بدء مكالمة مع ${selectedProspect.name}` 
                          : `Start Call with ${selectedProspect.name}`
                        }
                      </span>
                    </>
                  )}
                </button>
                
                <button className="btn-secondary w-full flex items-center justify-center space-x-2">
                  <MessageSquare className="h-4 w-4" />
                  <span>
                    {language === 'ar' ? 'إرسال رسالة نصية' : 'Send Text Message'}
                  </span>
                </button>

                <button className="btn-secondary w-full flex items-center justify-center space-x-2">
                  <Target className="h-4 w-4" />
                  <span>
                    {language === 'ar' ? 'جدولة مكالمة لاحقة' : 'Schedule Follow-up Call'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default VoiceAgents
