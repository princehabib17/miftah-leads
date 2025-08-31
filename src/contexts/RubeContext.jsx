import React, { createContext, useContext, useState, useEffect } from 'react'
import { storageManager } from '../utils/storageUtils'

const RubeContext = createContext()

export const useRube = () => {
  const context = useContext(RubeContext)
  if (!context) {
    throw new Error('useRube must be used within a RubeProvider')
  }
  return context
}

export const RubeProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false)
  const [currentVoice, setCurrentVoice] = useState(null)
  const [prospects, setProspects] = useState([])
  const [callHistory, setCallHistory] = useState([])
  const [generatedVoices, setGeneratedVoices] = useState([])
  const [settings, setSettings] = useState({})
  const [language, setLanguage] = useState('en')

  // Load data from localStorage on mount
  useEffect(() => {
    try {
      const loadedProspects = storageManager.getProspects()
      const loadedCallHistory = storageManager.getCallHistory()
      const loadedGeneratedVoices = storageManager.getGeneratedVoices()
      const loadedSettings = storageManager.getSettings()
      
      setProspects(loadedProspects || [])
      setCallHistory(loadedCallHistory || [])
      setGeneratedVoices(loadedGeneratedVoices || [])
      setSettings(loadedSettings || {})
      setLanguage(loadedSettings?.language || 'en')
    } catch (error) {
      console.error('Error loading initial data:', error)
      setProspects([])
      setCallHistory([])
      setGeneratedVoices([])
      setSettings({})
      setLanguage('en')
    }
  }, [])

  // Prospect management functions
  const addProspect = (prospectData) => {
    const newProspect = storageManager.addProspect(prospectData)
    if (newProspect) {
      setProspects(storageManager.getProspects())
      return newProspect
    }
    return null
  }

  const updateProspect = (id, updates) => {
    const updatedProspect = storageManager.updateProspect(id, updates)
    if (updatedProspect) {
      setProspects(storageManager.getProspects())
      return updatedProspect
    }
    return null
  }

  const deleteProspect = (id) => {
    const success = storageManager.deleteProspect(id)
    if (success) {
      setProspects(storageManager.getProspects())
    }
    return success
  }

  // Call history management
  const addCallRecord = (callData) => {
    const newRecord = storageManager.addCallRecord(callData)
    if (newRecord) {
      setCallHistory(storageManager.getCallHistory())
      return newRecord
    }
    return null
  }

  // Voice management
  const saveGeneratedVoice = (voiceData) => {
    const savedVoice = storageManager.saveGeneratedVoice(voiceData)
    if (savedVoice) {
      setGeneratedVoices(storageManager.getGeneratedVoices())
      return savedVoice
    }
    return null
  }

  const deleteGeneratedVoice = (id) => {
    const success = storageManager.deleteGeneratedVoice(id)
    if (success) {
      setGeneratedVoices(storageManager.getGeneratedVoices())
    }
    return success
  }

  // Settings management
  const updateSettings = (newSettings) => {
    try {
      const updatedSettings = storageManager.saveSettings(newSettings)
      if (updatedSettings) {
        setSettings(updatedSettings)
        if (newSettings.language) {
          setLanguage(newSettings.language)
        }
        return updatedSettings
      }
      return null
    } catch (error) {
      console.error('Error updating settings:', error)
      return null
    }
  }

  // CSV Export/Import
  const exportProspectsToCSV = () => {
    return storageManager.exportProspectsToCSV()
  }

  const importProspectsFromCSV = (csvText) => {
    const importedProspects = storageManager.importProspectsFromCSV(csvText)
    if (importedProspects.length > 0) {
      // Add imported prospects to existing ones
      importedProspects.forEach(prospect => {
        storageManager.addProspect(prospect)
      })
      setProspects(storageManager.getProspects())
      return importedProspects.length
    }
    return 0
  }

  const value = {
    isConnected,
    setIsConnected,
    currentVoice,
    setCurrentVoice,
    prospects,
    setProspects,
    callHistory,
    setCallHistory,
    generatedVoices,
    setGeneratedVoices,
    settings,
    language,
    // Functions
    addProspect,
    updateProspect,
    deleteProspect,
    addCallRecord,
    saveGeneratedVoice,
    deleteGeneratedVoice,
    updateSettings,
    exportProspectsToCSV,
    importProspectsFromCSV
  }

  return (
    <RubeContext.Provider value={value}>
      {children}
    </RubeContext.Provider>
  )
}
