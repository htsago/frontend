'use client'

import { ExternalLink, Star, Award, Clock, DollarSign } from 'lucide-react'

interface ComparisonData {
  courses: Array<{
    title: string
    provider: string
    duration: string
    price: string
    rating?: number
    link: string
    certificate: boolean
    score: number
  }>
  ranking: string[]
  summary: string
}

interface ComparisonTableProps {
  data: ComparisonData
}

export default function ComparisonTable({ data }: ComparisonTableProps) {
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

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600'
    if (score >= 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="card">
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-2">Kursvergleich</h4>
        <p className="text-sm text-gray-600">{data.summary}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Kurs
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Provider
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Bewertung
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dauer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Preis
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Aktion
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.courses.map((course, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      {course.certificate ? (
                        <Award className="h-5 w-5 text-primary-600" />
                      ) : (
                        <div className="h-5 w-5 bg-gray-200 rounded"></div>
                      )}
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                        {course.title}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {course.provider}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {course.rating ? (
                    <div className="flex items-center">
                      <div className="flex items-center mr-2">
                        {getRatingStars(course.rating)}
                      </div>
                      <span className="text-sm text-gray-900">{course.rating}/5.0</span>
                    </div>
                  ) : (
                    <span className="text-sm text-gray-500">Keine Bewertung</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1 text-gray-400" />
                    {course.duration}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-1 text-gray-400" />
                    <span className={course.price.toLowerCase().includes('free') ? 'text-green-600 font-medium' : ''}>
                      {course.price}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${getScoreColor(course.score)}`}>
                    {(course.score * 100).toFixed(0)}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <a
                    href={course.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-900 flex items-center"
                  >
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Ansehen
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Ranking */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h5 className="text-sm font-medium text-gray-900 mb-3">Empfohlene Reihenfolge:</h5>
        <div className="flex flex-wrap gap-2">
          {data.ranking.map((courseTitle, index) => (
            <div
              key={index}
              className="flex items-center px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
            >
              <span className="font-medium mr-2">#{index + 1}</span>
              <span className="truncate max-w-xs">{courseTitle}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
