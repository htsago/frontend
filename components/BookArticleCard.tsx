'use client'

import { ExternalLink, Star, BookOpen, Calendar, User, Bookmark } from 'lucide-react'

interface BookArticle {
  title: string
  author: string
  type: string
  description: string
  link: string
  rating: number
  publishDate?: string
  pages?: number
  source: string
}

interface BookArticleCardProps {
  books: BookArticle[]
}

export default function BookArticleCard({ books }: BookArticleCardProps) {
  // Sicherheitscheck für undefined oder leeres Array
  if (!books || books.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-medium border border-secondary-200 p-6">
        <div className="text-center text-gray-500">
          <BookOpen className="h-8 w-8 mx-auto mb-2 text-gray-300" />
          <p>Keine Bücher oder Artikel gefunden</p>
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

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'book':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'article':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getSourceColor = (source: string) => {
    const sourceLower = source.toLowerCase()
    if (sourceLower.includes('amazon')) return 'text-orange-600'
    if (sourceLower.includes('free')) return 'text-green-600'
    if (sourceLower.includes('real python')) return 'text-blue-600'
    return 'text-gray-600'
  }

  return (
    <div className="bg-white rounded-2xl shadow-medium border border-secondary-200 p-6">
      <div className="flex items-center mb-6">
        <div className="bg-warning-100 p-3 rounded-lg mr-4">
          <BookOpen className="h-6 w-6 text-warning-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-secondary-900">Empfohlene Bücher & Artikel</h3>
          <p className="text-sm text-secondary-600">{books.length} Ressourcen gefunden</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map((book, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group">
            {/* Header */}
            <div className="p-4 pb-3">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-base font-bold text-gray-900 line-clamp-2 leading-tight pr-2">
                  {book.title}
                </h4>
                <Bookmark className="h-4 w-4 text-gray-300 hover:text-primary-500 transition-colors cursor-pointer" />
              </div>

              {/* Type und Rating */}
              <div className="flex items-center justify-between mb-3">
                <div className={`px-2 py-1 rounded-full text-xs font-semibold border ${getTypeColor(book.type)}`}>
                  {book.type === 'book' ? 'Buch' : 'Artikel'}
                </div>
                <div className="flex items-center text-gray-600">
                  <div className="flex items-center mr-1">
                    {getRatingStars(book.rating)}
                  </div>
                  <span className="font-medium text-xs">{book.rating}/5.0</span>
                </div>
              </div>

              {/* Author und Date */}
              <div className="flex items-center justify-between mb-3 text-xs">
                <div className="flex items-center text-gray-600">
                  <User className="h-3 w-3 mr-1 text-gray-400" />
                  <span className="font-medium">{book.author}</span>
                </div>
                {book.publishDate && (
                  <div className="flex items-center text-gray-500">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>{book.publishDate}</span>
                  </div>
                )}
              </div>

              {/* Pages und Source */}
              <div className="flex items-center justify-between mb-3 text-xs">
                {book.pages && (
                  <div className="flex items-center text-gray-600">
                    <BookOpen className="h-3 w-3 mr-1 text-gray-400" />
                    <span className="font-medium">{book.pages} Seiten</span>
                  </div>
                )}
                <div className={`font-medium ${getSourceColor(book.source)}`}>
                  {book.source}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="px-4 pb-3">
              <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                {book.description}
              </p>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <a
                  href={book.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 bg-primary-600 text-white text-xs font-medium rounded-md hover:bg-primary-700 transition-colors"
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  {book.type === 'book' ? 'Buch ansehen' : 'Artikel lesen'}
                </a>

                <div className="flex items-center text-xs text-gray-500">
                  <Star className="h-3 w-3 mr-1 text-yellow-400" />
                  <span className="font-medium">{book.rating}/5</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
