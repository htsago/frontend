'use client'

import { ExternalLink, Users, Star, Award, Twitter, Linkedin, Instagram } from 'lucide-react'

interface Influencer {
  name: string
  title: string
  description: string
  followers: number
  platform: string
  link: string
  photo: string
  rating: number
  expertise: string[]
  verified: boolean
}

interface InfluencerCardProps {
  influencers: Influencer[]
}

export default function InfluencerCard({ influencers }: InfluencerCardProps) {
  // Sicherheitscheck für undefined oder leeres Array
  if (!influencers || influencers.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-medium border border-secondary-200 p-6">
        <div className="text-center text-gray-500">
          <Users className="h-8 w-8 mx-auto mb-2 text-gray-300" />
          <p>Keine Experten gefunden</p>
        </div>
      </div>
    )
  }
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

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'twitter': return Twitter
      case 'linkedin': return Linkedin
      case 'instagram': return Instagram
      default: return Users
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'twitter': return 'text-blue-500'
      case 'linkedin': return 'text-blue-600'
      case 'instagram': return 'text-pink-500'
      default: return 'text-secondary-600'
    }
  }

  const formatFollowers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`
    }
    return count.toString()
  }

  return (
    <div className="bg-white rounded-2xl shadow-medium border border-secondary-200 p-6">
      <div className="flex items-center mb-6">
        <div className="bg-accent-100 p-3 rounded-lg mr-4">
          <Users className="h-6 w-6 text-accent-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-secondary-900">Experten & Influencer</h3>
          <p className="text-sm text-secondary-600">{influencers.length} Experten gefunden</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {influencers.map((influencer, index) => {
          const PlatformIcon = getPlatformIcon(influencer.platform)
          const platformColor = getPlatformColor(influencer.platform)
          
          return (
            <div key={index} className="w-full bg-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 border border-secondary-200 overflow-hidden group">
              {/* Header with Photo */}
              <div className="relative h-32 bg-gradient-to-br from-accent-100 to-accent-200 flex items-center justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {influencer.name.split(' ').map(n => n[0]).join('')}
                </div>
                {influencer.verified && (
                  <div className="absolute top-2 right-2 bg-blue-500 text-white p-1 rounded-full">
                    <Award className="h-4 w-4" />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-lg font-bold text-secondary-900 line-clamp-1 leading-tight">
                      {influencer.name}
                    </h4>
                    <p className="text-sm text-secondary-600 font-medium">
                      {influencer.title}
                    </p>
                  </div>
                  <div className="flex items-center text-xs text-secondary-500">
                    <div className="flex items-center mr-1">
                      {getRatingStars(influencer.rating)}
                    </div>
                    <span className="font-medium">{influencer.rating}/5.0</span>
                  </div>
                </div>

                {/* Platform und Followers */}
                <div className="flex items-center justify-between mb-3">
                  <div className={`flex items-center text-sm ${platformColor}`}>
                    <PlatformIcon className="h-4 w-4 mr-2" />
                    <span className="font-medium">{influencer.platform}</span>
                  </div>
                  <div className="text-xs text-secondary-500">
                    {formatFollowers(influencer.followers)} Follower
                  </div>
                </div>

                {/* Expertise Tags */}
                <div className="mb-3">
                  <div className="flex flex-wrap gap-1">
                    {influencer.expertise.slice(0, 2).map((skill, skillIndex) => (
                      <span key={skillIndex} className="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                    {influencer.expertise.length > 2 && (
                      <span className="px-2 py-1 bg-secondary-100 text-secondary-600 rounded-full text-xs font-medium">
                        +{influencer.expertise.length - 2}
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="mb-4">
                  <p className="text-xs text-secondary-600 line-clamp-2 leading-relaxed">
                    {influencer.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center">
                  <a
                    href={influencer.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-accent-600 to-accent-700 text-white text-sm font-medium rounded-lg hover:from-accent-700 hover:to-accent-800 transition-colors shadow-sm"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Profil besuchen
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
