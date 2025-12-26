import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, User, ExternalLink, GitCompare, Sparkles } from 'lucide-react'
import { format } from 'date-fns'

const ArticleCard = ({ article, showComparison = false }) => {
  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy')
    } catch {
      return 'Unknown date'
    }
  }

  const truncateContent = (content, maxLength = 200) => {
    if (!content) return 'No content available'
    const plainText = content.replace(/<[^>]*>/g, '')
    return plainText.length > maxLength 
      ? plainText.substring(0, maxLength) + '...'
      : plainText
  }

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      {/* Article Type Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {article.isEnhanced ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
              <Sparkles className="h-3 w-3 mr-1" />
              Enhanced
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Original
            </span>
          )}
          
          {article.sourceUrl && (
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-600"
              title="View original source"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
        
        {showComparison && article.enhancedVersions?.length > 0 && (
          <Link
            to={`/compare/${article.id}/${article.enhancedVersions[0].id}`}
            className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700"
          >
            <GitCompare className="h-4 w-4 mr-1" />
            Compare
          </Link>
        )}
      </div>

      {/* Article Title */}
      <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
        <Link 
          to={`/article/${article.id}`}
          className="hover:text-primary-600 transition-colors duration-200"
        >
          {article.title}
        </Link>
      </h3>

      {/* Article Excerpt */}
      <p className="text-gray-600 mb-4 line-clamp-3">
        {article.excerpt || truncateContent(article.content)}
      </p>

      {/* Article Meta */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center space-x-4">
          {article.author && (
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              <span>{article.author}</span>
            </div>
          )}
          
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            <span>{formatDate(article.publishedAt || article.createdAt)}</span>
          </div>
        </div>

        <Link
          to={`/article/${article.id}`}
          className="text-primary-600 hover:text-primary-700 font-medium"
        >
          Read more →
        </Link>
      </div>

      {/* Enhanced Article References */}
      {article.isEnhanced && article.enhancementReferences?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-2">Enhanced using insights from:</p>
          <div className="flex flex-wrap gap-2">
            {article.enhancementReferences.slice(0, 2).map((ref, index) => (
              <a
                key={index}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary-600 hover:text-primary-700 bg-primary-50 px-2 py-1 rounded"
                title={ref.title}
              >
                {ref.author || 'External Source'}
              </a>
            ))}
            {article.enhancementReferences.length > 2 && (
              <span className="text-xs text-gray-400 px-2 py-1">
                +{article.enhancementReferences.length - 2} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ArticleCard