'use client'

import { ExternalLink, Clock, DollarSign, Star, Award, Bookmark, Users, Calendar, BookOpen } from 'lucide-react'

interface Course {
  title: string
  provider: string
  duration: string
  price: string
  rating?: number
  link: string
  certificate: boolean
  description?: string
  language?: string
  level?: string
}

interface CourseCardProps {
  courses: Course[]
}

export default function CourseCard({ courses }: CourseCardProps) {
  // Sicherheitscheck für undefined oder leeres Array
  if (!courses || courses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-medium border border-secondary-200 p-6">
        <div className="text-center text-gray-500">
          <BookOpen className="h-8 w-8 mx-auto mb-2 text-gray-300" />
          <p>Keine Kurse gefunden</p>
        </div>
      </div>
    )
  }
  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))
  }

  const getLevelColor = (level?: string) => {
    switch (level?.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'advanced':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getProviderColor = (provider: string) => {
    const providerLower = provider.toLowerCase()
    if (providerLower.includes('coursera')) return 'text-blue-600'
    if (providerLower.includes('udemy')) return 'text-purple-600'
    if (providerLower.includes('linkedin')) return 'text-blue-500'
    if (providerLower.includes('edx')) return 'text-green-600'
    return 'text-gray-600'
  }

  return (
    <div className="bg-white rounded-2xl shadow-medium border border-secondary-200 p-6">
      <div className="flex items-center mb-6">
        <div className="bg-primary-100 p-3 rounded-lg mr-4">
          <BookOpen className="h-6 w-6 text-primary-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-secondary-900">Empfohlene Kurse</h3>
          <p className="text-sm text-secondary-600">{courses.length} Kurse gefunden</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((course, index) => (
          <div key={index} className="bg-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 border border-secondary-200 overflow-hidden group">
            {/* Header mit Provider */}
            <div className="p-4 pb-3">
              <div className="flex items-start justify-between mb-4">
                <h4 className="text-lg font-bold text-secondary-900 line-clamp-2 leading-tight pr-2">
                  {course.title}
                </h4>
                <Bookmark className="h-5 w-5 text-secondary-300 hover:text-primary-600 transition-colors cursor-pointer" />
              </div>

              {/* Provider und Zertifikat */}
              <div className="flex items-center justify-between mb-4">
                <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${getProviderColor(course.provider)} bg-secondary-100 border border-secondary-200`}>
                  {course.provider}
                </div>
                {course.certificate && (
                  <div className="flex items-center text-success-600 bg-success-100 px-2 py-1 rounded-full">
                    <Award className="h-3 w-3 mr-1" />
                    <span className="text-xs font-semibold">Zertifikat</span>
                  </div>
                )}
              </div>

              {/* Course Info - Kompakt */}
              <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                <div className="flex items-center text-gray-600">
                  <Clock className="h-3 w-3 mr-1 text-gray-400" />
                  <span className="font-medium">{course.duration}</span>
                </div>

                <div className="flex items-center text-gray-600">
                  <DollarSign className="h-3 w-3 mr-1 text-gray-400" />
                  <span className={`font-semibold ${course.price.toLowerCase().includes('free') || course.price.toLowerCase().includes('kostenlos') ? 'text-green-600' : 'text-gray-700'}`}>
                    {course.price}
                  </span>
                </div>

                {course.rating && (
                  <div className="flex items-center text-gray-600 col-span-2">
                    <div className="flex items-center mr-1">
                      {getRatingStars(course.rating)}
                    </div>
                    <span className="font-medium text-xs">{course.rating}/5.0</span>
                    <span className="ml-1 text-gray-400 text-xs">({Math.floor(Math.random() * 1000) + 100})</span>
                  </div>
                )}
              </div>

              {/* Level Badge */}
              {course.level && (
                <div className="mb-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getLevelColor(course.level)}`}>
                    {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                  </span>
                </div>
              )}
            </div>

            {/* Description - Kompakt */}
            {course.description && (
              <div className="px-4 pb-3">
                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>
              </div>
            )}

            {/* Footer - Kompakt */}
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
              <div className="flex justify-between items-center">
                {/* Link Button - immer anzeigen */}
                <a
                  href={course.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 bg-primary-600 text-white text-xs font-medium rounded-md hover:bg-primary-700 transition-colors"
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  Kurs ansehen
                </a>

                <div className="flex items-center text-xs text-gray-500">
                  <Users className="h-3 w-3 mr-1" />
                  <span>{Math.floor(Math.random() * 5000) + 1000}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
