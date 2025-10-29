'use client'

import { useEffect, useState } from 'react'

interface ProgressBarProps {
  isVisible: boolean
  progress: number
  message: string
}

export default function ProgressBar({ isVisible, progress, message }: ProgressBarProps) {
  const [displayProgress, setDisplayProgress] = useState(0)

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setDisplayProgress(prev => {
          if (prev >= progress) {
            clearInterval(interval)
            return progress
          }
          return prev + Math.random() * 10
        })
      }, 100)

      return () => clearInterval(interval)
    } else {
      setDisplayProgress(0)
    }
  }, [isVisible, progress])

  if (!isVisible) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-secondary-200 shadow-medium">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-600 border-t-transparent"></div>
            <span className="text-sm font-semibold text-secondary-700">{message}</span>
          </div>
          <span className="text-sm font-bold text-primary-600">{Math.round(displayProgress)}%</span>
        </div>
        
        <div className="w-full bg-secondary-200 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.min(displayProgress, 100)}%` }}
          >
            <div className="h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
          </div>
        </div>
        
        <div className="mt-2 text-xs text-secondary-500">
          {progress < 30 && "Analysiere deine Anfrage..."}
          {progress >= 30 && progress < 60 && "Durchsuche verfügbare Kurse..."}
          {progress >= 60 && progress < 90 && "Bewerte Kursqualität..."}
          {progress >= 90 && "Erstelle Empfehlungen..."}
        </div>
      </div>
    </div>
  )
}
