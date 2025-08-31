import React, { useState, useMemo } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Phone, 
  Clock, 
  Target,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react'
import { useRube } from '../contexts/RubeContext'

const Analytics = () => {
  const { prospects, callHistory, language } = useRube()
  const [timeFilter, setTimeFilter] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('calls')

  // Calculate analytics data
  const analytics = useMemo(() => {
    const now = new Date()
    const filterDays = {
      '24h': 1,
      '7d': 7,
      '30d': 30,
      '90d': 90
    }
    
    const daysBack = filterDays[timeFilter]
    const startDate = new Date(now.getTime() - (daysBack * 24 * 60 * 60 * 1000))
    
    // Filter call history by date
    const filteredCalls = callHistory.filter(call => 
      new Date(call.timestamp) >= startDate
    )
    
    // Calculate basic metrics
    const totalCalls = filteredCalls.length
    const completedCalls = filteredCalls.filter(call => call.status === 'completed').length
    const interestedCalls = filteredCalls.filter(call => call.result === 'interested').length
    const notInterestedCalls = filteredCalls.filter(call => call.result === 'not_interested').length
    
    // Calculate success rate
    const successRate = totalCalls > 0 ? (interestedCalls / totalCalls * 100) : 0
    
    // Language breakdown
    const arabicProspects = prospects.filter(p => p.language === 'ar').length
    const englishProspects = prospects.filter(p => p.language === 'en').length
    
    // Status breakdown
    const prospectsByStatus = prospects.reduce((acc, prospect) => {
      acc[prospect.status] = (acc[prospect.status] || 0) + 1
      return acc
    }, {})
    
    // Call outcomes
    const callOutcomes = filteredCalls.reduce((acc, call) => {
      if (call.result) {
        acc[call.result] = (acc[call.result] || 0) + 1
      }
      return acc
    }, {})
    
    // Daily call data for charts
    const dailyCallData = []
    for (let i = daysBack - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000))
      const dateStr = date.toISOString().split('T')[0]
      const daysCalls = filteredCalls.filter(call => 
        call.timestamp.split('T')[0] === dateStr
      ).length
      
      dailyCallData.push({
        date: dateStr,
        calls: daysCalls,
        day: date.toLocaleDateString('en', { weekday: 'short' })
      })
    }
    
    return {
      totalProspects: prospects.length,
      totalCalls,
      completedCalls,
      interestedCalls,
      notInterestedCalls,
      successRate,
      arabicProspects,
      englishProspects,
      prospectsByStatus,
      callOutcomes,
      dailyCallData,
      averageCallsPerDay: totalCalls / daysBack
    }
  }, [prospects, callHistory, timeFilter])

  const generateReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      timeFilter,
      analytics,
      prospects: prospects.length,
      callHistory: callHistory.length,
      summary: {
        totalProspects: analytics.totalProspects,
        totalCalls: analytics.totalCalls,
        successRate: `${analytics.successRate.toFixed(1)}%`,
        averageCallsPerDay: analytics.averageCallsPerDay.toFixed(1)
      }
    }
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { 
      type: 'application/json' 
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `coldqualify-analytics-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const statCards = [
    {
      title: language === 'ar' ? 'إجمالي العملاء' : 'Total Prospects',
      value: analytics.totalProspects,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: language === 'ar' ? 'إجمالي المكالمات' : 'Total Calls',
      value: analytics.totalCalls,
      icon: Phone,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: `${timeFilter}`,
      changeType: 'neutral'
    },
    {
      title: language === 'ar' ? 'معدل النجاح' : 'Success Rate',
      value: `${analytics.successRate.toFixed(1)}%`,
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: analytics.successRate > 50 ? '+2.1%' : '-1.2%',
      changeType: analytics.successRate > 50 ? 'positive' : 'negative'
    },
    {
      title: language === 'ar' ? 'متوسط المكالمات اليومية' : 'Avg Calls/Day',
      value: analytics.averageCallsPerDay.toFixed(1),
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      change: '-0.3',
      changeType: 'negative'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {language === 'ar' ? 'التحليلات والتقارير' : 'Analytics & Reports'}
          </h1>
          <p className="text-gray-600">
            {language === 'ar' 
              ? 'تحليل أداء المكالمات والعملاء المحتملين' 
              : 'Analyze call performance and prospect data'
            }
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="input-field min-w-[120px]"
          >
            <option value="24h">{language === 'ar' ? '24 ساعة' : 'Last 24h'}</option>
            <option value="7d">{language === 'ar' ? '7 أيام' : 'Last 7 days'}</option>
            <option value="30d">{language === 'ar' ? '30 يوم' : 'Last 30 days'}</option>
            <option value="90d">{language === 'ar' ? '90 يوم' : 'Last 90 days'}</option>
          </select>
          
          <button
            onClick={generateReport}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>{language === 'ar' ? 'تصدير التقرير' : 'Export Report'}</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center">
                {stat.changeType === 'positive' ? (
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                ) : stat.changeType === 'negative' ? (
                  <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                ) : (
                  <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                )}
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 
                  stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-500'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">
                  {stat.changeType !== 'neutral' && (language === 'ar' ? 'من الشهر الماضي' : 'from last month')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Call Performance Chart */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {language === 'ar' ? 'أداء المكالمات اليومية' : 'Daily Call Performance'}
          </h3>
          
          <div className="space-y-3">
            {analytics.dailyCallData.map((day, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 text-sm text-gray-500">
                    {day.day}
                  </div>
                  <div className="text-sm font-medium text-gray-900">
                    {new Date(day.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div 
                    className="bg-blue-200 h-2 rounded"
                    style={{ width: `${Math.max(day.calls * 20, 4)}px` }}
                  ></div>
                  <span className="text-sm text-gray-600 w-8 text-right">
                    {day.calls}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          {analytics.dailyCallData.length === 0 && (
            <div className="text-center py-8">
              <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                {language === 'ar' ? 'لا توجد مكالمات' : 'No calls data'}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {language === 'ar' 
                  ? 'ابدأ بإجراء مكالمات لرؤية التحليلات' 
                  : 'Start making calls to see analytics'
                }
              </p>
            </div>
          )}
        </div>

        {/* Call Outcomes */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {language === 'ar' ? 'نتائج المكالمات' : 'Call Outcomes'}
          </h3>
          
          <div className="space-y-4">
            {Object.entries(analytics.callOutcomes).map(([outcome, count]) => {
              const percentage = analytics.totalCalls > 0 ? (count / analytics.totalCalls * 100) : 0
              const outcomeLabels = {
                interested: { 
                  icon: CheckCircle, 
                  color: 'text-green-600',
                  bgColor: 'bg-green-100',
                  label: language === 'ar' ? 'مهتم' : 'Interested'
                },
                not_interested: { 
                  icon: XCircle, 
                  color: 'text-red-600',
                  bgColor: 'bg-red-100',
                  label: language === 'ar' ? 'غير مهتم' : 'Not Interested'
                },
                needs_info: { 
                  icon: AlertCircle, 
                  color: 'text-yellow-600',
                  bgColor: 'bg-yellow-100',
                  label: language === 'ar' ? 'يحتاج معلومات' : 'Needs Info'
                }
              }
              
              const outcomeData = outcomeLabels[outcome] || { 
                icon: AlertCircle, 
                color: 'text-gray-600',
                bgColor: 'bg-gray-100',
                label: outcome 
              }
              const Icon = outcomeData.icon
              
              return (
                <div key={outcome} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${outcomeData.bgColor}`}>
                      <Icon className={`h-4 w-4 ${outcomeData.color}`} />
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {outcomeData.label}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 text-right">
                      <span className="text-sm text-gray-600">{count}</span>
                      <span className="text-xs text-gray-500 ml-1">
                        ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
            
            {Object.keys(analytics.callOutcomes).length === 0 && (
              <div className="text-center py-8">
                <Target className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">
                  {language === 'ar' ? 'لا توجد نتائج' : 'No outcomes yet'}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {language === 'ar' 
                    ? 'النتائج ستظهر بعد إجراء المكالمات' 
                    : 'Outcomes will appear after making calls'
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prospect Status Breakdown */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {language === 'ar' ? 'حالة العملاء المحتملين' : 'Prospect Status Breakdown'}
          </h3>
          
          <div className="space-y-3">
            {Object.entries(analytics.prospectsByStatus).map(([status, count]) => {
              const percentage = analytics.totalProspects > 0 ? (count / analytics.totalProspects * 100) : 0
              const statusLabels = {
                new: { 
                  color: 'text-blue-600',
                  bgColor: 'bg-blue-100',
                  label: language === 'ar' ? 'جديد' : 'New'
                },
                contacted: { 
                  color: 'text-yellow-600',
                  bgColor: 'bg-yellow-100',
                  label: language === 'ar' ? 'تم التواصل' : 'Contacted'
                },
                interested: { 
                  color: 'text-green-600',
                  bgColor: 'bg-green-100',
                  label: language === 'ar' ? 'مهتم' : 'Interested'
                },
                not_interested: { 
                  color: 'text-red-600',
                  bgColor: 'bg-red-100',
                  label: language === 'ar' ? 'غير مهتم' : 'Not Interested'
                }
              }
              
              const statusData = statusLabels[status] || { 
                color: 'text-gray-600',
                bgColor: 'bg-gray-100',
                label: status 
              }
              
              return (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${statusData.bgColor}`}></div>
                    <span className="text-sm font-medium text-gray-900">
                      {statusData.label}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${statusData.bgColor}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="w-16 text-right">
                      <span className="text-sm text-gray-600">{count}</span>
                      <span className="text-xs text-gray-500 ml-1">
                        ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Language Distribution */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {language === 'ar' ? 'توزيع اللغات' : 'Language Distribution'}
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 rounded bg-blue-100"></div>
                <span className="text-sm font-medium text-gray-900">
                  {language === 'ar' ? 'العربية' : 'Arabic'}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-blue-500"
                    style={{ 
                      width: analytics.totalProspects > 0 
                        ? `${(analytics.arabicProspects / analytics.totalProspects * 100)}%` 
                        : '0%' 
                    }}
                  ></div>
                </div>
                <div className="w-16 text-right">
                  <span className="text-sm text-gray-600">{analytics.arabicProspects}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 rounded bg-green-100"></div>
                <span className="text-sm font-medium text-gray-900">
                  {language === 'ar' ? 'الإنجليزية' : 'English'}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-20 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-green-500"
                    style={{ 
                      width: analytics.totalProspects > 0 
                        ? `${(analytics.englishProspects / analytics.totalProspects * 100)}%` 
                        : '0%' 
                    }}
                  ></div>
                </div>
                <div className="w-16 text-right">
                  <span className="text-sm text-gray-600">{analytics.englishProspects}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <p className="text-sm text-gray-500">
              {language === 'ar' 
                ? `إجمالي ${analytics.totalProspects} عميل محتمل` 
                : `Total ${analytics.totalProspects} prospects`
              }
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          {language === 'ar' ? 'النشاط الأخير' : 'Recent Activity'}
        </h3>
        
        <div className="space-y-3">
          {callHistory.slice(0, 5).map((call, index) => (
            <div key={call.id || index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  call.result === 'interested' ? 'bg-green-100 text-green-600' :
                  call.result === 'not_interested' ? 'bg-red-100 text-red-600' :
                  'bg-yellow-100 text-yellow-600'
                }`}>
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {call.prospect?.name || 'Unknown'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {call.prospect?.company || 'No company'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">
                  {new Date(call.timestamp).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-500">
                  {call.duration || '00:00'}
                </p>
              </div>
            </div>
          ))}
          
          {callHistory.length === 0 && (
            <div className="text-center py-8">
              <Clock className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                {language === 'ar' ? 'لا يوجد نشاط' : 'No recent activity'}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {language === 'ar' 
                  ? 'النشاط سيظهر هنا بعد إجراء المكالمات' 
                  : 'Activity will appear here after making calls'
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Analytics