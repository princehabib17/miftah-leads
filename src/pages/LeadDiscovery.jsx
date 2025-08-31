import React, { useState } from 'react'
import { Search, Globe, Target, Database, Zap, Users, Building, Phone, Mail } from 'lucide-react'

const LeadDiscovery = () => {
  const [isScraping, setIsScraping] = useState(false)
  const [scrapingProgress, setScrapingProgress] = useState(0)
  const [discoveredLeads, setDiscoveredLeads] = useState([])

  const scrapingTargets = [
    {
      id: 'uae-tech',
      name: 'UAE Tech Companies',
      description: 'Startup and mid-size tech companies in UAE',
      url: 'https://example.com/uae-tech-directory',
      fields: ['company_name', 'website', 'contact_person', 'phone', 'email', 'industry', 'company_size'],
      estimatedLeads: 150
    },
    {
      id: 'saudi-financial',
      name: 'Saudi Financial Services',
      description: 'Financial services and insurance companies in KSA',
      url: 'https://example.com/saudi-financial-directory',
      fields: ['company_name', 'website', 'contact_person', 'phone', 'email', 'services', 'regulatory_status'],
      estimatedLeads: 200
    },
    {
      id: 'kuwait-logistics',
      name: 'Kuwait Logistics',
      description: 'Logistics and supply chain companies in Kuwait',
      url: 'https://example.com/kuwait-logistics-directory',
      fields: ['company_name', 'website', 'contact_person', 'phone', 'email', 'logistics_type', 'fleet_size'],
      estimatedLeads: 80
    }
  ]

  const handleStartScraping = async (target) => {
    setIsScraping(true)
    setScrapingProgress(0)
    
    // Simulate scraping progress
    const interval = setInterval(() => {
      setScrapingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScraping(false)
          
          // Add sample discovered leads
          const sampleLeads = [
            {
              id: Date.now(),
              company: 'Dubai Tech Solutions',
              contact: 'Ahmed Al-Rashid',
              phone: '+971501234567',
              email: 'ahmed@dubaitech.ae',
              website: 'https://dubaitech.ae',
              industry: 'Technology',
              source: target.name
            },
            {
              id: Date.now() + 1,
              company: 'Riyadh Digital Innovations',
              contact: 'Sarah Johnson',
              phone: '+966501234567',
              email: 'sarah@riyadhdigital.sa',
              website: 'https://riyadhdigital.sa',
              industry: 'Digital Services',
              source: target.name
            }
          ]
          
          setDiscoveredLeads(prev => [...prev, ...sampleLeads])
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const handleExportLeads = () => {
    // This would export to Supabase, Google Sheets, and Airtable
    alert('Exporting leads to all connected platforms...')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lead Discovery & Web Scraping</h1>
        <p className="text-gray-600">Automatically discover and qualify leads using AI-powered web scraping</p>
      </div>

      {/* Scraping Targets */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Web Scraping Targets</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {scrapingTargets.map((target) => (
            <div key={target.id} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <Globe className="h-6 w-6 text-blue-600" />
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                  {target.estimatedLeads} leads
                </span>
              </div>
              
              <h4 className="font-medium text-gray-900 mb-2">{target.name}</h4>
              <p className="text-sm text-gray-600 mb-3">{target.description}</p>
              
              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Fields to extract:</p>
                <div className="flex flex-wrap gap-1">
                  {target.fields.map((field) => (
                    <span key={field} className="px-2 py-1 bg-gray-100 text-xs rounded">
                      {field}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleStartScraping(target)}
                disabled={isScraping}
                className="btn-secondary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isScraping ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                    <span>Scraping...</span>
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    <span>Start Scraping</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Scraping Progress */}
      {isScraping && (
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Scraping Progress</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Extracting data from websites...</span>
              <span className="text-sm font-medium">{scrapingProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${scrapingProgress}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500">
              Using Firecrawl AI to extract structured lead data...
            </p>
          </div>
        </div>
      )}

      {/* Discovered Leads */}
      {discoveredLeads.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Discovered Leads ({discoveredLeads.length})
            </h3>
            <button
              onClick={handleExportLeads}
              className="btn-primary flex items-center space-x-2"
            >
              <Zap className="h-4 w-4" />
              <span>Export to All Platforms</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Industry
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {discoveredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Building className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{lead.company}</div>
                          <div className="text-sm text-gray-500">{lead.website}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{lead.contact}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{lead.phone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{lead.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {lead.industry}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {lead.source}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Integration Status */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Data Integration Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 border rounded-lg">
            <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <h4 className="font-medium">Supabase</h4>
            <p className="text-sm text-gray-600">Primary Database</p>
            <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-2"></div>
            <p className="text-xs text-gray-500 mt-1">Connected</p>
          </div>
          
          <div className="text-center p-4 border rounded-lg">
            <Database className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <h4 className="font-medium">Google Sheets</h4>
            <p className="text-sm text-gray-600">Executive Reports</p>
            <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-2"></div>
            <p className="text-xs text-gray-500 mt-1">Connected</p>
          </div>
          
          <div className="text-center p-4 border rounded-lg">
            <Database className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h4 className="font-medium">Airtable</h4>
            <p className="text-sm text-gray-600">Team Management</p>
            <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-2"></div>
            <p className="text-xs text-gray-500 mt-1">Connected</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeadDiscovery
