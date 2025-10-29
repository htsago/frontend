'use client'

import { ExternalLink, BookOpen, Calendar, Star, FileText } from 'lucide-react'

interface ArticleBook {
  title: string
  author: string
  type: 'article' | 'book'
  description: string
  link: string
  rating: number
  publishDate: string
  pages?: number
  readTime?: number
  source: string
}

interface ArticleBookCardProps {
  item: ArticleBook
}

export default function ArticleBookCard({ item }: ArticleBookCardProps) {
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

  const getTypeColor = (type: string) => {
    return type === 'book' 
      ? 'bg-warning-100 text-warning-700' 
      : 'bg-primary-100 text-primary-700'
  }

  const getTypeIcon = (type: string) => {
    return type === 'book' ? BookOpen : FileText
  }

  const TypeIcon = getTypeIcon(item.type)

  return (
    <div className="w-72 bg-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 border border-secondary-200 overflow-hidden group">
      {/* Header */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <h4 className="text-lg font-bold text-secondary-900 line-clamp-2 leading-tight pr-2">
            {item.title}
          </h4>
          <div className={`flex items-center px-2 py-1 rounded-full text-xs font-semibold ${getTypeColor(item.type)}`}>
            <TypeIcon className="h-3 w-3 mr-1" />
            {item.type === 'book' ? 'Buch' : 'Artikel'}
          </div>
        </div>

        {/* Author und Source */}
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-secondary-600 font-medium">
            von {item.author}
          </div>
          <div className="text-xs text-secondary-500">
            {item.source}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
          <div className="flex items-center text-secondary-600">
            <Calendar className="h-3 w-3 mr-1 text-secondary-400" />
            <span className="font-medium">{item.publishDate}</span>
          </div>

          {item.type === 'book' && item.pages ? (
            <div className="flex items-center text-secondary-600">
              <BookOpen className="h-3 w-3 mr-1 text-secondary-400" />
              <span className="font-medium">{item.pages} Seiten</span>
            </div>
          ) : item.readTime ? (
            <div className="flex items-center text-secondary-600">
              <FileText className="h-3 w-3 mr-1 text-secondary-400" />
              <span className="font-medium">{item.readTime} Min</span>
            </div>
          ) : null}

          <div className="flex items-center text-secondary-600 col-span-2">
            <div className="flex items-center mr-1">
              {getRatingStars(item.rating)}
            </div>
            <span className="font-medium text-xs">{item.rating}/5.0</span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="px-4 pb-3">
        <p className="text-xs text-secondary-600 line-clamp-3 leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-gradient-to-r from-secondary-50 to-primary-50 border-t border-secondary-100">
        <div className="flex justify-between items-center">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-secondary-600 to-secondary-700 text-white text-sm font-medium rounded-lg hover:from-secondary-700 hover:to-secondary-800 transition-colors shadow-sm"
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            {item.type === 'book' ? 'Lesen' : 'Artikel lesen'}
          </a>
        </div>
      </div>
    </div>
  )
}
