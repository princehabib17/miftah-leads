import React, { useState } from 'react'
import { 
  Plus, 
  ArrowRight, 
  MessageSquare, 
  Phone, 
  Clock, 
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Play,
  Save,
  Download,
  Upload
} from 'lucide-react'
import { useRube } from '../contexts/RubeContext'

const LogicBuilder = () => {
  const { language } = useRube()
  const [selectedNode, setSelectedNode] = useState(null)
  const [flowName, setFlowName] = useState('Sales Call Flow')
  const [nodes, setNodes] = useState([
    {
      id: '1',
      type: 'start',
      label: language === 'ar' ? 'بداية المكالمة' : 'Start Call',
      x: 100,
      y: 100,
      connections: ['2']
    },
    {
      id: '2',
      type: 'message',
      label: language === 'ar' ? 'رسالة ترحيب' : 'Welcome Message',
      x: 300,
      y: 100,
      connections: ['3'],
      content: language === 'ar' 
        ? 'مرحباً، أنا أحمد من كولدكواليفاي. هل لديك دقيقتان للحديث؟'
        : 'Hello, I\'m Ahmed from ColdQualify. Do you have two minutes to talk?'
    },
    {
      id: '3',
      type: 'wait',
      label: language === 'ar' ? 'انتظار الإجابة' : 'Wait for Response',
      x: 500,
      y: 100,
      connections: ['4', '5'],
      duration: 5
    },
    {
      id: '4',
      type: 'message',
      label: language === 'ar' ? 'المتابعة المهتمة' : 'Interested Follow-up',
      x: 400,
      y: 250,
      connections: ['6'],
      content: language === 'ar' 
        ? 'رائع! نحن نساعد الشركات في تحسين عملية المبيعات بنسبة 300%'
        : 'Great! We help companies improve their sales process by 300%'
    },
    {
      id: '5',
      type: 'message',
      label: language === 'ar' ? 'غير مهتم' : 'Not Interested',
      x: 600,
      y: 250,
      connections: ['7'],
      content: language === 'ar' 
        ? 'أتفهم ذلك. هل يمكنني إرسال معلومات سريعة عبر البريد الإلكتروني؟'
        : 'I understand. Can I send you some quick information via email?'
    },
    {
      id: '6',
      type: 'end',
      label: language === 'ar' ? 'جدولة اجتماع' : 'Schedule Meeting',
      x: 400,
      y: 400,
      connections: [],
      outcome: 'meeting_scheduled'
    },
    {
      id: '7',
      type: 'end',
      label: language === 'ar' ? 'إرسال معلومات' : 'Send Info',
      x: 600,
      y: 400,
      connections: [],
      outcome: 'email_sent'
    }
  ])

  const nodeTypes = {
    start: { 
      icon: Play, 
      color: 'bg-green-100 text-green-600 border-green-200',
      label: language === 'ar' ? 'بداية' : 'Start'
    },
    message: { 
      icon: MessageSquare, 
      color: 'bg-blue-100 text-blue-600 border-blue-200',
      label: language === 'ar' ? 'رسالة' : 'Message'
    },
    wait: { 
      icon: Clock, 
      color: 'bg-yellow-100 text-yellow-600 border-yellow-200',
      label: language === 'ar' ? 'انتظار' : 'Wait'
    },
    end: { 
      icon: CheckCircle, 
      color: 'bg-red-100 text-red-600 border-red-200',
      label: language === 'ar' ? 'نهاية' : 'End'
    }
  }

  const addNode = (type) => {
    const newNode = {
      id: Date.now().toString(),
      type,
      label: `${nodeTypes[type].label} ${nodes.length + 1}`,
      x: 200 + Math.random() * 300,
      y: 200 + Math.random() * 200,
      connections: []
    }
    
    if (type === 'message') {
      newNode.content = language === 'ar' ? 'أدخل رسالتك هنا' : 'Enter your message here'
    }
    
    if (type === 'wait') {
      newNode.duration = 3
    }
    
    if (type === 'end') {
      newNode.outcome = 'completed'
    }
    
    setNodes([...nodes, newNode])
  }

  const updateNode = (nodeId, updates) => {
    setNodes(nodes.map(node => 
      node.id === nodeId ? { ...node, ...updates } : node
    ))
  }

  const deleteNode = (nodeId) => {
    setNodes(nodes.filter(node => node.id !== nodeId))
    // Remove connections to this node
    setNodes(prevNodes => prevNodes.map(node => ({
      ...node,
      connections: node.connections.filter(id => id !== nodeId)
    })))
  }

  const connectNodes = (fromId, toId) => {
    setNodes(nodes.map(node => 
      node.id === fromId 
        ? { ...node, connections: [...(node.connections || []), toId] }
        : node
    ))
  }

  const exportFlow = () => {
    const flowData = {
      name: flowName,
      nodes,
      createdAt: new Date().toISOString(),
      language
    }
    
    const blob = new Blob([JSON.stringify(flowData, null, 2)], { 
      type: 'application/json' 
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${flowName.replace(/\s+/g, '-').toLowerCase()}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const testFlow = () => {
    alert(
      language === 'ar' 
        ? 'سيتم تشغيل اختبار التدفق قريباً في النسخة المدفوعة'
        : 'Flow testing will be available in the paid version'
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {language === 'ar' ? 'منشئ المنطق المرئي' : 'Visual Logic Builder'}
          </h1>
          <p className="text-gray-600">
            {language === 'ar' 
              ? 'إنشاء تدفقات مبيعات مخصصة بصرياً' 
              : 'Create custom sales flows visually'
            }
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={testFlow}
            className="btn-secondary flex items-center space-x-2"
          >
            <Play className="h-4 w-4" />
            <span>{language === 'ar' ? 'اختبار التدفق' : 'Test Flow'}</span>
          </button>
          
          <button
            onClick={exportFlow}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>{language === 'ar' ? 'تصدير' : 'Export'}</span>
          </button>
          
          <button className="btn-primary flex items-center space-x-2">
            <Save className="h-4 w-4" />
            <span>{language === 'ar' ? 'حفظ' : 'Save'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Toolbar */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'عناصر التدفق' : 'Flow Elements'}
            </h3>
            
            <div className="space-y-3">
              {Object.entries(nodeTypes).map(([type, config]) => (
                <button
                  key={type}
                  onClick={() => addNode(type)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg border-2 border-dashed transition-colors ${config.color} hover:bg-opacity-80`}
                >
                  <config.icon className="h-5 w-5" />
                  <span className="font-medium">{config.label}</span>
                  <Plus className="h-4 w-4 ml-auto" />
                </button>
              ))}
            </div>
          </div>

          {/* Flow Settings */}
          <div className="card mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'إعدادات التدفق' : 'Flow Settings'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ar' ? 'اسم التدفق' : 'Flow Name'}
                </label>
                <input
                  type="text"
                  value={flowName}
                  onChange={(e) => setFlowName(e.target.value)}
                  className="input-field"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'ar' ? 'اللغة الافتراضية' : 'Default Language'}
                </label>
                <select className="input-field">
                  <option value="en">{language === 'ar' ? 'الإنجليزية' : 'English'}</option>
                  <option value="ar">{language === 'ar' ? 'العربية' : 'Arabic'}</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="lg:col-span-2">
          <div className="card min-h-[600px] relative overflow-hidden">
            <div className="absolute inset-0 bg-gray-50">
              <svg className="absolute inset-0 w-full h-full">
                {/* Grid pattern */}
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Connections */}
                {nodes.map(node => 
                  (node.connections || []).map(targetId => {
                    const target = nodes.find(n => n.id === targetId)
                    if (!target) return null
                    
                    return (
                      <line
                        key={`${node.id}-${targetId}`}
                        x1={node.x + 75}
                        y1={node.y + 25}
                        x2={target.x + 75}
                        y2={target.y + 25}
                        stroke="#6b7280"
                        strokeWidth="2"
                        markerEnd="url(#arrowhead)"
                      />
                    )
                  })
                )}
                
                {/* Arrow marker */}
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                    refX="0" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                  </marker>
                </defs>
              </svg>
              
              {/* Nodes */}
              {nodes.map(node => {
                const nodeConfig = nodeTypes[node.type]
                const Icon = nodeConfig.icon
                
                return (
                  <div
                    key={node.id}
                    className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                      selectedNode?.id === node.id ? 'z-20' : 'z-10'
                    }`}
                    style={{ left: node.x, top: node.y }}
                    onClick={() => setSelectedNode(node)}
                  >
                    <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 bg-white shadow-sm ${nodeConfig.color} ${
                      selectedNode?.id === node.id ? 'ring-2 ring-primary-500' : ''
                    }`}>
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium min-w-0 truncate">
                        {node.label}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Properties Panel */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'خصائص العنصر' : 'Element Properties'}
            </h3>
            
            {selectedNode ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'ar' ? 'التسمية' : 'Label'}
                  </label>
                  <input
                    type="text"
                    value={selectedNode.label}
                    onChange={(e) => updateNode(selectedNode.id, { label: e.target.value })}
                    className="input-field"
                  />
                </div>
                
                {selectedNode.type === 'message' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'ar' ? 'محتوى الرسالة' : 'Message Content'}
                    </label>
                    <textarea
                      value={selectedNode.content || ''}
                      onChange={(e) => updateNode(selectedNode.id, { content: e.target.value })}
                      className="input-field min-h-[100px]"
                      placeholder={language === 'ar' ? 'أدخل رسالتك هنا...' : 'Enter your message here...'}
                    />
                  </div>
                )}
                
                {selectedNode.type === 'wait' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'ar' ? 'مدة الانتظار (ثواني)' : 'Wait Duration (seconds)'}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="60"
                      value={selectedNode.duration || 3}
                      onChange={(e) => updateNode(selectedNode.id, { duration: parseInt(e.target.value) })}
                      className="input-field"
                    />
                  </div>
                )}
                
                {selectedNode.type === 'end' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'ar' ? 'النتيجة' : 'Outcome'}
                    </label>
                    <select
                      value={selectedNode.outcome || 'completed'}
                      onChange={(e) => updateNode(selectedNode.id, { outcome: e.target.value })}
                      className="input-field"
                    >
                      <option value="completed">{language === 'ar' ? 'مكتمل' : 'Completed'}</option>
                      <option value="meeting_scheduled">{language === 'ar' ? 'تم جدولة اجتماع' : 'Meeting Scheduled'}</option>
                      <option value="email_sent">{language === 'ar' ? 'تم إرسال بريد إلكتروني' : 'Email Sent'}</option>
                      <option value="not_interested">{language === 'ar' ? 'غير مهتم' : 'Not Interested'}</option>
                    </select>
                  </div>
                )}
                
                <div className="pt-4 border-t">
                  <button
                    onClick={() => deleteNode(selectedNode.id)}
                    className="btn-danger w-full flex items-center justify-center space-x-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>{language === 'ar' ? 'حذف العنصر' : 'Delete Element'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  {language === 'ar' ? 'لم يتم اختيار عنصر' : 'No Element Selected'}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {language === 'ar' 
                    ? 'اختر عنصراً من التدفق لتعديل خصائصه'
                    : 'Select an element from the flow to edit its properties'
                  }
                </p>
              </div>
            )}
          </div>
          
          {/* Flow Statistics */}
          <div className="card mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {language === 'ar' ? 'إحصائيات التدفق' : 'Flow Statistics'}
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">
                  {language === 'ar' ? 'إجمالي العناصر' : 'Total Elements'}
                </span>
                <span className="text-sm font-medium text-gray-900">{nodes.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">
                  {language === 'ar' ? 'نقاط النهاية' : 'End Points'}
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {nodes.filter(node => node.type === 'end').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">
                  {language === 'ar' ? 'الرسائل' : 'Messages'}
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {nodes.filter(node => node.type === 'message').length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LogicBuilder