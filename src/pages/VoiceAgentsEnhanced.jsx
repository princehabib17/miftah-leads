import React, { useState } from 'react'
import { Mic, Phone, Search, Database, Zap } from 'lucide-react'

const VoiceAgentsEnhanced = () => {
  const [activeTab, setActiveTab] = useState('voice')
  const [isCalling, setIsCalling] = useState(false)

  const tabs = [
    { id: 'voice', name: 'Voice Generation', icon: Mic },
    { id: 'scraping', name: 'Lead Discovery', icon: Search },
    { id: 'data', name: 'Data Integration', icon: Database },
    { id: 'calls', name: 'Call Management', icon: Phone }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Voice Agents with Retell.ai</h1>
        <p className="text-gray-600">Advanced lead qualification with web scraping and multi-platform data sync</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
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
      {activeTab === 'voice' && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Retell.ai Voice Integration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Available Voices</h4>
              <div className="space-y-2">
                <div className="p-3 border rounded-lg">
                  <p className="font-medium">Ahmed - Professional Arabic</p>
                  <p className="text-sm text-gray-600">Retell Agent: agent_arabic_professional</p>
                </div>
                <div className="p-3 border rounded-lg">
                  <p className="font-medium">Sarah - Friendly English</p>
                  <p className="text-sm text-gray-600">Retell Agent: agent_english_friendly</p>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Call Scripts</h4>
              <textarea
                rows={6}
                className="input-field w-full"
                placeholder="Enter your call script here..."
              />
              <button className="btn-primary mt-2 w-full">Generate Voice with Retell.ai</button>
            </div>
          </div>
        </div>
      )}

      {/* Lead Discovery Tab */}
      {activeTab === 'scraping' && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Web Scraping with Firecrawl</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Tech Companies UAE</h4>
              <p className="text-sm text-gray-600 mb-3">Extract startup and mid-size tech companies</p>
              <button className="btn-secondary w-full">Start Extraction</button>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Saudi Financial Services</h4>
              <p className="text-sm text-gray-600 mb-3">Financial services and insurance companies</p>
              <button className="btn-secondary w-full">Start Extraction</button>
            </div>
          </div>
        </div>
      )}

      {/* Data Integration Tab */}
      {activeTab === 'data' && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Multi-Platform Data Sync</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h4 className="font-medium">Supabase</h4>
              <p className="text-sm text-gray-600">Primary Database</p>
              <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-2"></div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Database className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h4 className="font-medium">Google Sheets</h4>
              <p className="text-sm text-gray-600">Executive Reports</p>
              <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-2"></div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Database className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h4 className="font-medium">Airtable</h4>
              <p className="text-sm text-gray-600">Team Management</p>
              <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-2"></div>
            </div>
          </div>
          <button className="btn-primary mt-4 w-full flex items-center justify-center space-x-2">
            <Zap className="h-4 w-4" />
            <span>Sync All Data Now</span>
          </button>
        </div>
      )}

      {/* Call Management Tab */}
      {activeTab === 'calls' && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">AI Call Management</h3>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Ready to Call</h4>
              <p className="text-sm text-gray-600">5 prospects ready for AI voice calls</p>
            </div>
            <button 
              onClick={() => setIsCalling(true)}
              disabled={isCalling}
              className="btn-success w-full flex items-center justify-center space-x-2"
            >
              {isCalling ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Initiating Calls...</span>
                </>
              ) : (
                <>
                  <Phone className="h-4 w-4" />
                  <span>Start AI Call Campaign</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default VoiceAgentsEnhanced
