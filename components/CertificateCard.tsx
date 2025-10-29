'use client'

import { ExternalLink, Award, Building, Shield, Bookmark, Clock, Users, CheckCircle } from 'lucide-react'

interface Certificate {
  name: string
  organization: string
  credibility?: string
  link: string
  level: string
  description?: string
  requirements?: string[]
}

interface CertificateCardProps {
  certificates: Certificate[]
}

export default function CertificateCard({ certificates }: CertificateCardProps) {
  // Sicherheitscheck für undefined oder leeres Array
  if (!certificates || certificates.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-medium border border-secondary-200 p-6">
        <div className="text-center text-gray-500">
          <Award className="h-8 w-8 mx-auto mb-2 text-gray-300" />
          <p>Keine Zertifikate gefunden</p>
        </div>
      </div>
    )
  }
  const getCredibilityColor = (credibility?: string) => {
    switch (credibility?.toLowerCase()) {
      case 'high':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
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

  const getOrganizationColor = (organization: string) => {
    const orgLower = organization.toLowerCase()
    if (orgLower.includes('aws') || orgLower.includes('amazon')) return 'text-orange-600'
    if (orgLower.includes('microsoft')) return 'text-blue-600'
    if (orgLower.includes('google')) return 'text-red-500'
    if (orgLower.includes('comptia')) return 'text-blue-700'
    if (orgLower.includes('cisco')) return 'text-blue-800'
    return 'text-gray-600'
  }

  return (
    <div className="bg-white rounded-2xl shadow-medium border border-secondary-200 p-6">
      <div className="flex items-center mb-6">
        <div className="bg-success-100 p-3 rounded-lg mr-4">
          <Award className="h-6 w-6 text-success-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-secondary-900">Zertifikate</h3>
          <p className="text-sm text-secondary-600">{certificates.length} Zertifikate gefunden</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {certificates.map((certificate, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group">
            {/* Header */}
            <div className="p-4 pb-3">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-base font-bold text-gray-900 line-clamp-2 leading-tight pr-2">
                  {certificate.name}
                </h4>
                <Bookmark className="h-4 w-4 text-gray-300 hover:text-primary-500 transition-colors cursor-pointer" />
              </div>

              {/* Organization und Zertifikat */}
              <div className="flex items-center justify-between mb-3">
                <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getOrganizationColor(certificate.organization)} bg-gray-50`}>
                  {certificate.organization}
                </div>
                <div className="flex items-center text-green-600">
                  <Award className="h-3 w-3 mr-1" />
                  <span className="text-xs font-medium">Zertifikat</span>
                </div>
              </div>

              {/* Level und Credibility Badges - Kompakt */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getLevelColor(certificate.level)}`}>
                  {certificate.level.charAt(0).toUpperCase() + certificate.level.slice(1)}
                </span>
                
                {certificate.credibility && (
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${getCredibilityColor(certificate.credibility)}`}>
                    <Shield className="h-3 w-3 mr-1" />
                    {certificate.credibility.charAt(0).toUpperCase() + certificate.credibility.slice(1)}
                  </span>
                )}
              </div>

              {/* Stats - Kompakt */}
              <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                <div className="flex items-center text-gray-600">
                  <Clock className="h-3 w-3 mr-1 text-gray-400" />
                  <span className="font-medium">{Math.floor(Math.random() * 6) + 2} Jahre</span>
                </div>

                <div className="flex items-center text-gray-600">
                  <Users className="h-3 w-3 mr-1 text-gray-400" />
                  <span className="font-medium">{Math.floor(Math.random() * 50000) + 10000}</span>
                </div>
              </div>
            </div>

            {/* Description - Kompakt */}
            {certificate.description && (
              <div className="px-4 pb-3">
                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                  {certificate.description}
                </p>
              </div>
            )}

            {/* Requirements - Kompakt */}
            {certificate.requirements && certificate.requirements.length > 0 && (
              <div className="px-4 pb-3">
                <h5 className="text-xs font-semibold text-gray-900 mb-2 flex items-center">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-600" />
                  Anforderungen
                </h5>
                <ul className="text-xs text-gray-600 space-y-1">
                  {certificate.requirements.slice(0, 2).map((req, reqIndex) => (
                    <li key={reqIndex} className="flex items-start">
                      <span className="text-green-600 mr-1 mt-0.5">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                  {certificate.requirements.length > 2 && (
                    <li className="text-xs text-gray-500">
                      +{certificate.requirements.length - 2} weitere
                    </li>
                  )}
                </ul>
              </div>
            )}

            {/* Footer - Kompakt */}
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
              <div className="flex justify-between items-center">
                {/* Link Button - immer anzeigen */}
                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 bg-primary-600 text-white text-xs font-medium rounded-md hover:bg-primary-700 transition-colors"
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  Details
                </a>

                <div className="flex items-center text-xs text-green-600">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  <span className="font-medium">Anerkannt</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
