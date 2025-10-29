'use client'

import React, { useState } from 'react'
import { BookOpen, Award, Star, Users } from 'lucide-react'
import CourseCard from '@/components/CourseCard'
import CertificateCard from '@/components/CertificateCard'
import BookArticleCard from '@/components/BookArticleCard'
import ComparisonTable from '@/components/ComparisonTable'
import ProgressBar from '@/components/ProgressBar'
import ChatInterface from '@/components/ChatInterface'
import HorizontalRow from '@/components/HorizontalRow'
import InfluencerCard from '@/components/InfluencerCard'
import YouTubeChannelCard from '@/components/YouTubeChannelCard'

interface UIComponent {
  component_type: string
  data: any[]
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<UIComponent[]>([])
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [progressMessage, setProgressMessage] = useState('')
  const [isLoadingContent, setIsLoadingContent] = useState(true)

  // Real data from backend - no simulation
  const [learningContent, setLearningContent] = useState({
    paidCourses: [] as any[],
    freeCourses: [] as any[],
    certificates: [] as any[],
    books: [] as any[],
    influencers: [] as any[],
    youtubeChannels: [] as any[]
  })

  // Load learning content on component mount
  React.useEffect(() => {
    const loadLearningContent = async () => {
      try {
        const response = await fetch('http://localhost:8001/learning-content')
        if (response.ok) {
          const responseData = await response.json()
          // Handle the success response structure from backend
          const data = responseData.data || responseData
          
          setLearningContent({
            paidCourses: data.paid_courses || [],
            freeCourses: data.free_courses || [],
            certificates: data.certificates || [],
            books: data.articles_books || [],
            influencers: data.influencers || [],
            youtubeChannels: data.youtube_channels || []
          })
        } else {
          console.error('Failed to load learning content:', response.status, response.statusText)
          // Set empty arrays as fallback
          setLearningContent({
            paidCourses: [],
            freeCourses: [],
            certificates: [],
            books: [],
            influencers: [],
            youtubeChannels: []
          })
        }
      } catch (error) {
        console.error('Error loading learning content:', error)
        // Set empty arrays as fallback
        setLearningContent({
          paidCourses: [],
          freeCourses: [],
          certificates: [],
          books: [],
          influencers: [],
          youtubeChannels: []
        })
      } finally {
        setIsLoadingContent(false)
      }
    }
    loadLearningContent()
  }, [])

  const handleSearch = async (query: string) => {
    if (!query.trim()) return
    
    setIsSearching(true)
    setError(null)
    setProgress(0)
    setProgressMessage('Verarbeite deine Anfrage...')
    setResults([]) // Clear previous results

    try {
      const response = await fetch(`http://localhost:8001/chat/stream?message=${encodeURIComponent(query)}`)

      if (!response.ok) {
        const errorText = await response.text()
        let errorMessage = `HTTP error! status: ${response.status}`
        try {
          const errorData = JSON.parse(errorText)
          errorMessage = errorData.detail || errorData.message || errorMessage
        } catch {
          // If not JSON, use the text as is
          errorMessage = errorText || errorMessage
        }
        throw new Error(errorMessage)
      }

      const reader = response.body?.getReader()
      if (!reader) {
        throw new Error('No response body')
      }

      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || '' // Keep incomplete line in buffer

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              
              // Validate data structure
              if (!data.type) {
                console.warn('Received data without type:', data)
                continue
              }
              
              switch (data.type) {
                case 'status':
                  if (typeof data.progress === 'number') {
                    setProgress(Math.max(0, Math.min(100, data.progress)))
                  }
                  if (typeof data.message === 'string') {
                    setProgressMessage(data.message)
                  }
                  break
                  
                case 'courses':
                  if (Array.isArray(data.data)) {
                    setResults(prev => {
                      const existing = prev.find(r => r.component_type === 'CourseCard')
                      if (existing) {
                        return prev.map(r => 
                          r.component_type === 'CourseCard' 
                            ? { ...r, data: [...r.data, ...data.data] }
                            : r
                        )
                      }
                      return [...prev, { component_type: 'CourseCard', data: data.data }]
                    })
                  }
                  break
                  
                case 'certificates':
                  if (Array.isArray(data.data)) {
                    setResults(prev => {
                      const existing = prev.find(r => r.component_type === 'CertificateCard')
                      if (existing) {
                        return prev.map(r => 
                          r.component_type === 'CertificateCard' 
                            ? { ...r, data: [...r.data, ...data.data] }
                            : r
                        )
                      }
                      return [...prev, { component_type: 'CertificateCard', data: data.data }]
                    })
                  }
                  break
                  
                case 'books':
                  if (Array.isArray(data.data)) {
                    setResults(prev => {
                      const existing = prev.find(r => r.component_type === 'BookArticleCard')
                      if (existing) {
                        return prev.map(r => 
                          r.component_type === 'BookArticleCard' 
                            ? { ...r, data: [...r.data, ...data.data] }
                            : r
                        )
                      }
                      return [...prev, { component_type: 'BookArticleCard', data: data.data }]
                    })
                  }
                  break
                  
                case 'influencers':
                  if (Array.isArray(data.data)) {
                    setResults(prev => {
                      const existing = prev.find(r => r.component_type === 'InfluencerCard')
                      if (existing) {
                        return prev.map(r => 
                          r.component_type === 'InfluencerCard' 
                            ? { ...r, data: [...r.data, ...data.data] }
                            : r
                        )
                      }
                      return [...prev, { component_type: 'InfluencerCard', data: data.data }]
                    })
                  }
                  break
                  
                case 'youtube_channels':
                  if (Array.isArray(data.data)) {
                    setResults(prev => {
                      const existing = prev.find(r => r.component_type === 'YouTubeChannelCard')
                      if (existing) {
                        return prev.map(r => 
                          r.component_type === 'YouTubeChannelCard' 
                            ? { ...r, data: [...r.data, ...data.data] }
                            : r
                        )
                      }
                      return [...prev, { component_type: 'YouTubeChannelCard', data: data.data }]
                    })
                  }
                  break
                  
                case 'complete':
                  setProgress(100)
                  setProgressMessage('Fertig!')
                  break
                  
                case 'error':
                  if (typeof data.message === 'string') {
                    setError(data.message)
                  }
                  break
                  
                default:
                  console.warn('Unknown data type received:', data.type)
              }
            } catch (parseError) {
              console.error('Error parsing SSE data:', parseError, 'Line:', line)
            }
          }
        }
      }
    } catch (error) {
      console.error('Search error:', error)
      setError(error instanceof Error ? error.message : 'An error occurred while searching')
      setResults([])
    } finally {
      setIsSearching(false)
      setProgress(0)
      setProgressMessage('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      {/* Progress Bar */}
      <ProgressBar 
        isVisible={isSearching} 
        progress={progress} 
        message={progressMessage} 
      />
      
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm shadow-medium border-b border-secondary-200">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-3 rounded-xl shadow-medium">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-secondary-900">Course AI Assistant</h1>
                <p className="text-sm text-secondary-600">Dein intelligenter Lernbegleiter</p>
              </div>
            </div>
            
            {/* Header Badges */}
            <div className="hidden md:flex items-center space-x-6">
              <div className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                5 Empfehlungen
              </div>
              <div className="bg-success-100 text-success-800 px-3 py-1 rounded-full text-sm font-medium">
                ∞ Kategorien
              </div>
              <div className="bg-accent-100 text-accent-800 px-3 py-1 rounded-full text-sm font-medium">
                AI Powered
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Side by Side Layout */}
      <main className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-200px)]">
          {/* Left Side - Chat Interface */}
          <div className="lg:col-span-1">
            <ChatInterface onSearch={handleSearch} isSearching={isSearching} />
          </div>

          {/* Right Side - Results and Learning Rows */}
          <div className="lg:col-span-2 overflow-y-auto">
            {/* Welcome State */}
            {results.length === 0 && !error && (
              <div className="h-full flex items-center justify-center">
                <div className="text-center max-w-4xl">
                  {/* Hero Section */}
                  <div className="bg-gradient-to-br from-primary-100 to-accent-100 p-8 rounded-3xl mb-8 shadow-strong border border-primary-200">
                    <div className="flex justify-center mb-6">
                      <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-4 rounded-2xl shadow-medium">
                        <BookOpen className="h-12 w-12 text-white" />
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold text-secondary-900 mb-4">
                      Willkommen beim Course AI Assistant
                    </h2>
                    <p className="text-lg text-secondary-700 mb-6 max-w-2xl mx-auto">
                      Entdecke die besten Kurse, Zertifikate, Bücher und Experten für deine Lernreise. 
                      Unser KI-Assistent findet für dich die perfekten Lernressourcen.
                    </p>
                  </div>

                  {/* Feature Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-primary-200 shadow-medium hover:shadow-strong transition-shadow">
                      <div className="bg-primary-100 p-3 rounded-lg mb-4 w-fit">
                        <BookOpen className="h-6 w-6 text-primary-600" />
                      </div>
                      <h3 className="text-lg font-bold text-secondary-900 mb-2">Kurse</h3>
                      <p className="text-sm text-secondary-600">Finde die besten Online-Kurse von Udemy, Coursera und mehr</p>
                    </div>
                    
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-success-200 shadow-medium hover:shadow-strong transition-shadow">
                      <div className="bg-success-100 p-3 rounded-lg mb-4 w-fit">
                        <Award className="h-6 w-6 text-success-600" />
                      </div>
                      <h3 className="text-lg font-bold text-secondary-900 mb-2">Zertifikate</h3>
                      <p className="text-sm text-secondary-600">Entdecke anerkannte Zertifizierungen für deine Karriere</p>
                    </div>
                    
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-warning-200 shadow-medium hover:shadow-strong transition-shadow">
                      <div className="bg-warning-100 p-3 rounded-lg mb-4 w-fit">
                        <Users className="h-6 w-6 text-warning-600" />
                      </div>
                      <h3 className="text-lg font-bold text-secondary-900 mb-2">Experten</h3>
                      <p className="text-sm text-secondary-600">Folge den besten Experten auf GitHub, LinkedIn und mehr</p>
                    </div>
                  </div>


                  {/* Category Tags */}
                  <div className="bg-white rounded-2xl shadow-medium border border-secondary-200 p-6">
                    <h3 className="text-lg font-bold text-secondary-900 mb-4">Beliebte Kategorien</h3>
                    <div className="flex flex-wrap justify-center gap-3">
                      <span className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-primary-200 transition-colors cursor-pointer">
                        Web Development
                      </span>
                      <span className="bg-success-100 text-success-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-success-200 transition-colors cursor-pointer">
                        Mobile Development
                      </span>
                      <span className="bg-warning-100 text-warning-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-warning-200 transition-colors cursor-pointer">
                        AI & Machine Learning
                      </span>
                      <span className="bg-accent-100 text-accent-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-accent-200 transition-colors cursor-pointer">
                        DevOps
                      </span>
                      <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-200 transition-colors cursor-pointer">
                        Data Science
                      </span>
                      <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors cursor-pointer">
                        Cybersecurity
                      </span>
                      <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-green-200 transition-colors cursor-pointer">
                        Cloud Computing
                      </span>
                      <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-red-200 transition-colors cursor-pointer">
                        Blockchain
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Results Display */}
            {results.length > 0 && (
              <div className="space-y-6">
                {results.map((result, index) => {
                  switch (result.component_type) {
                    case 'CourseCard':
                      return <CourseCard key={index} courses={result.data} />
                    case 'CertificateCard':
                      return <CertificateCard key={index} certificates={result.data} />
                    case 'BookArticleCard':
                      return <BookArticleCard key={index} books={result.data} />
                    case 'InfluencerCard':
                      return <InfluencerCard key={index} influencers={result.data} />
                    case 'YouTubeChannelCard':
                      return <YouTubeChannelCard key={index} channels={result.data} />
                    case 'ComparisonTable':
                      return (
                        <div key={index} className="bg-white rounded-2xl shadow-medium border border-secondary-200 p-6">
                          <div className="flex items-center mb-4">
                            <div className="bg-purple-100 p-2 rounded-lg mr-3">
                              <Star className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900">Detaillierter Vergleich</h3>
                              <p className="text-sm text-gray-600">Vergleiche alle Optionen auf einen Blick</p>
                            </div>
                          </div>
                          <div className="text-center text-gray-500 py-8">
                            <Star className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                            <p>Vergleichstabelle wird geladen...</p>
                          </div>
                        </div>
                      )
                    default:
                      return null
                  }
                })}
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="h-full flex items-center justify-center">
                <div className="bg-red-50 border-l-4 border-red-400 rounded-lg p-6 max-w-md">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">Fehler</h3>
                      <div className="mt-2 text-sm text-red-700">
                        <p>{error}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}