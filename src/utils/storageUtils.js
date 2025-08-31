// Local storage utilities for lead management
const STORAGE_KEYS = {
  PROSPECTS: 'coldqualify_prospects',
  CALL_HISTORY: 'coldqualify_call_history',
  SETTINGS: 'coldqualify_settings',
  GENERATED_VOICES: 'coldqualify_voices'
}

class StorageManager {
  // Prospects Management
  getProspects() {
    try {
      const prospects = localStorage.getItem(STORAGE_KEYS.PROSPECTS)
      return prospects ? JSON.parse(prospects) : this.getDefaultProspects()
    } catch (error) {
      console.error('Error loading prospects:', error)
      return this.getDefaultProspects()
    }
  }

  saveProspects(prospects) {
    try {
      localStorage.setItem(STORAGE_KEYS.PROSPECTS, JSON.stringify(prospects))
      return true
    } catch (error) {
      console.error('Error saving prospects:', error)
      return false
    }
  }

  addProspect(prospect) {
    const prospects = this.getProspects()
    const newProspect = {
      id: Date.now(),
      ...prospect,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    prospects.push(newProspect)
    return this.saveProspects(prospects) ? newProspect : null
  }

  updateProspect(id, updates) {
    const prospects = this.getProspects()
    const index = prospects.findIndex(p => p.id === id)
    
    if (index !== -1) {
      prospects[index] = {
        ...prospects[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
      return this.saveProspects(prospects) ? prospects[index] : null
    }
    return null
  }

  deleteProspect(id) {
    const prospects = this.getProspects()
    const filteredProspects = prospects.filter(p => p.id !== id)
    return this.saveProspects(filteredProspects)
  }

  // Call History Management
  getCallHistory() {
    try {
      const history = localStorage.getItem(STORAGE_KEYS.CALL_HISTORY)
      return history ? JSON.parse(history) : []
    } catch (error) {
      console.error('Error loading call history:', error)
      return []
    }
  }

  addCallRecord(callRecord) {
    const history = this.getCallHistory()
    const newRecord = {
      id: Date.now(),
      ...callRecord,
      timestamp: new Date().toISOString()
    }
    history.unshift(newRecord) // Add to beginning
    
    // Keep only last 1000 records
    const trimmedHistory = history.slice(0, 1000)
    
    try {
      localStorage.setItem(STORAGE_KEYS.CALL_HISTORY, JSON.stringify(trimmedHistory))
      return newRecord
    } catch (error) {
      console.error('Error saving call record:', error)
      return null
    }
  }

  // Generated Voices Storage
  getGeneratedVoices() {
    try {
      const voices = localStorage.getItem(STORAGE_KEYS.GENERATED_VOICES)
      return voices ? JSON.parse(voices) : []
    } catch (error) {
      console.error('Error loading generated voices:', error)
      return []
    }
  }

  saveGeneratedVoice(voiceData) {
    const voices = this.getGeneratedVoices()
    const newVoice = {
      id: Date.now(),
      ...voiceData,
      createdAt: new Date().toISOString()
    }
    
    voices.unshift(newVoice)
    
    // Keep only last 50 generated voices
    const trimmedVoices = voices.slice(0, 50)
    
    try {
      localStorage.setItem(STORAGE_KEYS.GENERATED_VOICES, JSON.stringify(trimmedVoices))
      return newVoice
    } catch (error) {
      console.error('Error saving generated voice:', error)
      return null
    }
  }

  deleteGeneratedVoice(id) {
    const voices = this.getGeneratedVoices()
    const filteredVoices = voices.filter(v => v.id !== id)
    try {
      localStorage.setItem(STORAGE_KEYS.GENERATED_VOICES, JSON.stringify(filteredVoices))
      return true
    } catch (error) {
      console.error('Error deleting generated voice:', error)
      return false
    }
  }

  // Settings Management
  getSettings() {
    try {
      const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS)
      return settings ? JSON.parse(settings) : this.getDefaultSettings()
    } catch (error) {
      console.error('Error loading settings:', error)
      return this.getDefaultSettings()
    }
  }

  saveSettings(settings) {
    try {
      const currentSettings = this.getSettings()
      const updatedSettings = {
        ...currentSettings,
        ...settings,
        updatedAt: new Date().toISOString()
      }
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updatedSettings))
      return updatedSettings
    } catch (error) {
      console.error('Error saving settings:', error)
      return null
    }
  }

  // CSV Export/Import
  exportProspectsToCSV() {
    const prospects = this.getProspects()
    
    if (prospects.length === 0) {
      return null
    }

    // CSV Headers
    const headers = ['Name', 'Company', 'Phone', 'Email', 'Language', 'Status', 'Last Contact', 'Created At']
    
    // Convert prospects to CSV rows
    const csvRows = [
      headers.join(','),
      ...prospects.map(prospect => [
        `"${prospect.name || ''}"`,
        `"${prospect.company || ''}"`,
        `"${prospect.phone || ''}"`,
        `"${prospect.email || ''}"`,
        prospect.language || 'en',
        prospect.status || 'new',
        prospect.lastContact || '',
        prospect.createdAt || ''
      ].join(','))
    ]

    return csvRows.join('\n')
  }

  importProspectsFromCSV(csvText) {
    try {
      const lines = csvText.split('\n')
      const headers = lines[0].toLowerCase().split(',')
      
      const prospects = []
      
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim()
        if (!line) continue
        
        const values = this.parseCSVLine(line)
        
        const prospect = {
          name: this.cleanCSVValue(values[0]),
          company: this.cleanCSVValue(values[1]),
          phone: this.cleanCSVValue(values[2]),
          email: this.cleanCSVValue(values[3]),
          language: this.cleanCSVValue(values[4]) || 'en',
          status: this.cleanCSVValue(values[5]) || 'new',
          lastContact: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        
        // Validate required fields
        if (prospect.name && (prospect.phone || prospect.email)) {
          prospects.push(prospect)
        }
      }
      
      return prospects
    } catch (error) {
      console.error('Error parsing CSV:', error)
      return []
    }
  }

  parseCSVLine(line) {
    const values = []
    let current = ''
    let inQuotes = false
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      
      if (char === '"') {
        inQuotes = !inQuotes
      } else if (char === ',' && !inQuotes) {
        values.push(current)
        current = ''
      } else {
        current += char
      }
    }
    
    values.push(current)
    return values
  }

  cleanCSVValue(value) {
    return value ? value.replace(/^"|"$/g, '').trim() : ''
  }

  // Default data
  getDefaultProspects() {
    return [
      {
        id: 1,
        name: 'Ahmed Al-Rashid',
        company: 'Dubai Tech Solutions',
        phone: '+971501234567',
        email: 'ahmed@dubaitech.ae',
        language: 'ar',
        status: 'new',
        lastContact: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        company: 'Abu Dhabi Innovations',
        phone: '+971502345678',
        email: 'sarah@adinnovations.ae',
        language: 'en',
        status: 'new',
        lastContact: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 3,
        name: 'Mohammed Al-Zahra',
        company: 'Riyadh Digital',
        phone: '+966501234567',
        email: 'mohammed@riyadhdigital.sa',
        language: 'ar',
        status: 'contacted',
        lastContact: new Date(Date.now() - 86400000).toISOString(), // Yesterday
        createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        updatedAt: new Date(Date.now() - 86400000).toISOString()
      }
    ]
  }

  getDefaultSettings() {
    return {
      language: 'en',
      theme: 'light',
      autoSync: false,
      voiceSettings: {
        rate: 0.9,
        pitch: 1,
        volume: 1
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  }

  // Clear all data (for demo reset)
  clearAllData() {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
  }

  // Get storage usage info
  getStorageInfo() {
    let totalSize = 0
    const info = {}
    
    Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
      const data = localStorage.getItem(key)
      const size = data ? new Blob([data]).size : 0
      info[name.toLowerCase()] = {
        size: size,
        sizeKB: (size / 1024).toFixed(2)
      }
      totalSize += size
    })
    
    return {
      ...info,
      total: {
        size: totalSize,
        sizeKB: (totalSize / 1024).toFixed(2),
        sizeMB: (totalSize / (1024 * 1024)).toFixed(2)
      }
    }
  }
}

// Export singleton instance
export const storageManager = new StorageManager()