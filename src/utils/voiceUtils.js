// Free voice generation using Web Speech API
export class VoiceGenerator {
  constructor() {
    this.synthesis = window.speechSynthesis
    this.voices = []
    this.loadVoices()
  }

  loadVoices() {
    this.voices = this.synthesis.getVoices()
    
    // If voices aren't loaded yet, wait for the event
    if (this.voices.length === 0) {
      this.synthesis.addEventListener('voiceschanged', () => {
        this.voices = this.synthesis.getVoices()
      })
    }
  }

  getAvailableVoices() {
    return this.voices.map(voice => ({
      id: voice.name.replace(/\s+/g, '_').toLowerCase(),
      name: voice.name,
      language: voice.lang,
      localService: voice.localService,
      default: voice.default,
      nativeVoice: voice
    }))
  }

  // Get Arabic voices
  getArabicVoices() {
    return this.getAvailableVoices().filter(voice => 
      voice.language.startsWith('ar') || 
      voice.name.toLowerCase().includes('arab')
    )
  }

  // Get English voices  
  getEnglishVoices() {
    return this.getAvailableVoices().filter(voice => 
      voice.language.startsWith('en')
    )
  }

  // Generate speech and return audio URL
  async generateSpeech(text, voiceId, options = {}) {
    return new Promise((resolve, reject) => {
      if (!this.synthesis) {
        reject(new Error('Speech synthesis not supported'))
        return
      }

      const utterance = new SpeechSynthesisUtterance(text)
      
      // Find the selected voice
      const selectedVoice = this.voices.find(v => 
        v.name.replace(/\s+/g, '_').toLowerCase() === voiceId
      )
      
      if (selectedVoice) {
        utterance.voice = selectedVoice
      }

      // Enhanced speech settings for more natural sound
      utterance.rate = options.rate || 0.85  // Slightly slower for clarity
      utterance.pitch = options.pitch || 0.95  // Slightly lower pitch
      utterance.volume = options.volume || 0.9  // Slightly softer

      // Record the speech
      const mediaRecorder = this.createMediaRecorder()
      const audioChunks = []

      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data)
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' })
        const audioUrl = URL.createObjectURL(audioBlob)
        
        resolve({
          audioUrl,
          audioBlob,
          duration: this.estimateDuration(text),
          text,
          voiceId,
          timestamp: new Date().toISOString()
        })
      }

      utterance.onstart = () => {
        mediaRecorder.start()
      }

      utterance.onend = () => {
        setTimeout(() => {
          mediaRecorder.stop()
        }, 500) // Give a small buffer
      }

      utterance.onerror = (error) => {
        reject(error)
      }

      // Start speaking
      this.synthesis.speak(utterance)
    })
  }

  createMediaRecorder() {
    // Create a silent audio context to record system audio
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const destination = audioContext.createMediaStreamDestination()
    
    return new MediaRecorder(destination.stream, {
      mimeType: 'audio/webm;codecs=opus'
    })
  }

  estimateDuration(text) {
    // Rough estimate: 150 words per minute average speaking rate
    const words = text.split(' ').length
    const minutes = words / 150
    const seconds = Math.ceil(minutes * 60)
    
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // Enhanced playback with natural speech patterns
  playText(text, voiceId, options = {}) {
    const utterance = new SpeechSynthesisUtterance(text)
    
    const selectedVoice = this.voices.find(v => 
      v.name.replace(/\s+/g, '_').toLowerCase() === voiceId
    )
    
    if (selectedVoice) {
      utterance.voice = selectedVoice
    }

    // More natural speech settings
    utterance.rate = options.rate || 0.85
    utterance.pitch = options.pitch || 0.95
    utterance.volume = options.volume || 0.9
    
    // Add natural pauses for punctuation
    const naturalText = text
      .replace(/\./g, '. ')
      .replace(/\,/g, ', ')
      .replace(/\;/g, '; ')
      .replace(/\:/g, ': ')
      .replace(/\!/g, '! ')
      .replace(/\?/g, '? ')
      .replace(/\s+/g, ' ')
      .trim()
    
    utterance.text = naturalText

    this.synthesis.speak(utterance)
  }

  stop() {
    this.synthesis.cancel()
  }
}

// Export singleton instance
export const voiceGenerator = new VoiceGenerator()