'use client'

import { ExternalLink, Users, Play, Star } from 'lucide-react'

interface YouTubeChannel {
  name: string
  description: string
  subscribers: number
  videos: number
  link: string
  thumbnail: string
  category: string
  rating: number
}

interface YouTubeChannelCardProps {
  channels: YouTubeChannel[]
}

export default function YouTubeChannelCard({ channels }: YouTubeChannelCardProps) {
  // Sicherheitscheck für undefined oder leeres Array
  if (!channels || channels.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-medium border border-secondary-200 p-6">
        <div className="text-center text-gray-500">
          <Play className="h-8 w-8 mx-auto mb-2 text-gray-300" />
          <p>Keine YouTube-Kanäle gefunden</p>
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

  const formatSubscribers = (count: number) => {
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
        <div className="bg-danger-100 p-3 rounded-lg mr-4">
          <Play className="h-6 w-6 text-danger-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-secondary-900">YouTube-Kanäle</h3>
          <p className="text-sm text-secondary-600">{channels.length} Kanäle gefunden</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {channels.map((channel, index) => (
          <div key={index} className="w-full max-w-sm bg-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 border border-secondary-200 overflow-hidden group">
            {/* Thumbnail */}
            <div className="relative h-32 bg-gradient-to-br from-danger-100 to-danger-200 flex items-center justify-center">
              <div className="w-16 h-16 bg-danger-600 rounded-full flex items-center justify-center">
                <Play className="h-8 w-8 text-white" />
              </div>
              <div className="absolute top-2 right-2 bg-danger-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                YouTube
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-lg font-bold text-secondary-900 line-clamp-1 leading-tight pr-2">
                  {channel.name}
                </h4>
                <div className="flex items-center text-xs text-secondary-500">
                  <div className="flex items-center mr-1">
                    {getRatingStars(channel.rating)}
                  </div>
                  <span className="font-medium">{channel.rating}/5.0</span>
                </div>
              </div>

              {/* Category */}
              <div className="mb-3">
                <span className="px-2 py-1 bg-danger-100 text-danger-700 rounded-full text-xs font-medium">
                  {channel.category}
                </span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 gap-2 mb-3 text-xs">
                <div className="flex items-center text-secondary-600">
                  <Users className="h-3 w-3 mr-1 text-secondary-400 flex-shrink-0" />
                  <span className="font-medium truncate">{formatSubscribers(channel.subscribers)} Abonnenten</span>
                </div>

                <div className="flex items-center text-secondary-600">
                  <Play className="h-3 w-3 mr-1 text-secondary-400 flex-shrink-0" />
                  <span className="font-medium truncate">{channel.videos} Videos</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-4">
                <p className="text-xs text-secondary-600 line-clamp-2 leading-relaxed">
                  {channel.description}
                </p>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center">
                <a
                  href={channel.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-danger-600 to-danger-700 text-white text-sm font-medium rounded-lg hover:from-danger-700 hover:to-danger-800 transition-colors shadow-sm"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Kanal besuchen
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
