'use client'

import { ExternalLink, Clock, DollarSign, Star, Award, Users } from 'lucide-react'

interface PaidCourse {
  title: string
  provider: string
  duration: string
  price: string
  rating: number
  link: string
  certificate: boolean
  description: string
  students: number
  instructor: string
}

interface PaidCourseCardProps {
  course: PaidCourse
}

export default function PaidCourseCard({ course }: PaidCourseCardProps) {
  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))
  }

  const getProviderColor = (provider: string) => {
    const providerLower = provider.toLowerCase()
    if (providerLower.includes('coursera')) return 'text-primary-600'
    if (providerLower.includes('udemy')) return 'text-accent-600'
    if (providerLower.includes('linkedin')) return 'text-primary-500'
    if (providerLower.includes('edx')) return 'text-success-600'
    return 'text-secondary-600'
  }

  return (
    <div className="w-80 bg-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 border border-secondary-200 overflow-hidden group">
      {/* Header */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <h4 className="text-lg font-bold text-secondary-900 line-clamp-2 leading-tight pr-2">
            {course.title}
          </h4>
          <div className="flex items-center text-success-600 bg-success-100 px-2 py-1 rounded-full">
            <Award className="h-3 w-3 mr-1" />
            <span className="text-xs font-semibold">Premium</span>
          </div>
        </div>

        {/* Provider und Instructor */}
        <div className="flex items-center justify-between mb-3">
          <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${getProviderColor(course.provider)} bg-secondary-100 border border-secondary-200`}>
            {course.provider}
          </div>
          <div className="text-xs text-secondary-500">
            von {course.instructor}
          </div>
        </div>

        {/* Course Info */}
        <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
          <div className="flex items-center text-secondary-600">
            <Clock className="h-3 w-3 mr-1 text-secondary-400" />
            <span className="font-medium">{course.duration}</span>
          </div>

          <div className="flex items-center text-secondary-600">
            <DollarSign className="h-3 w-3 mr-1 text-secondary-400" />
            <span className="font-semibold text-primary-600">{course.price}</span>
          </div>

          <div className="flex items-center text-secondary-600 col-span-2">
            <div className="flex items-center mr-1">
              {getRatingStars(course.rating)}
            </div>
            <span className="font-medium text-xs">{course.rating}/5.0</span>
            <span className="ml-1 text-secondary-400 text-xs">({course.students})</span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="px-4 pb-3">
        <p className="text-xs text-secondary-600 line-clamp-2 leading-relaxed">
          {course.description}
        </p>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-gradient-to-r from-primary-50 to-accent-50 border-t border-secondary-100">
        <div className="flex justify-between items-center">
          <a
            href={course.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-medium rounded-lg hover:from-primary-700 hover:to-primary-800 transition-colors shadow-sm"
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Jetzt kaufen
          </a>

          <div className="flex items-center text-xs text-secondary-500">
            <Users className="h-3 w-3 mr-1" />
            <span>{course.students.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
