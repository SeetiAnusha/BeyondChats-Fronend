import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, User, ExternalLink, Sparkles } from 'lucide-react'
import Layout from '../components/Layout'
import LoadingSkeleton from '../components/LoadingSkeleton'
import { articlesApi } from '../services/api'

const ArticlePage = () => {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true)
        const data = await articlesApi.getById(id)
        setArticle(data)
      } catch (err) {
        setError(err.message || 'Article not found')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchArticle()
    }
  }, [id])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const createMarkup = (htmlContent) => {
    return { __html: htmlContent }
  }

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <LoadingSkeleton />
        </div>
      </Layout>
    )
  }

  if (error) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link
              to="/"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Articles
            </Link>
          </div>
        </div>
      </Layout>
    )
  }

  if (!article) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
            <Link
              to="/"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Articles
            </Link>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Articles
        </Link>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            {article.isEnhanced && (
              <span className="inline-flex items-center px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                <Sparkles className="w-3 h-3 mr-1" />
                Enhanced
              </span>
            )}
            {article.isOriginal && (
              <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                Original
              </span>
            )}
            <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full capitalize">
              {article.status}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
            {article.author && (
              <div className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                <span>{article.author}</span>
              </div>
            )}
            
            {article.publishedAt && (
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{formatDate(article.publishedAt)}</span>
              </div>
            )}

            {article.sourceUrl && (
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                <ExternalLink className="w-4 h-4 mr-1" />
                <span>Source</span>
              </a>
            )}
          </div>

          {article.excerpt && (
            <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-blue-500 pl-4 italic">
              {article.excerpt}
            </p>
          )}
        </header>

        {/* Article Content */}
        <article className="prose prose-lg max-w-none">
          <div 
            dangerouslySetInnerHTML={createMarkup(article.content)}
            className="article-content"
          />
        </article>

        {/* Related Articles */}
        {(article.originalArticle || (article.enhancedVersions && article.enhancedVersions.length > 0)) && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
            
            {article.originalArticle && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Original Article</h3>
                <Link
                  to={`/article/${article.originalArticle.id}`}
                  className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <h4 className="font-medium text-gray-900">{article.originalArticle.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    By {article.originalArticle.author} • {formatDate(article.originalArticle.publishedAt)}
                  </p>
                </Link>
              </div>
            )}

            {article.enhancedVersions && article.enhancedVersions.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Enhanced Versions</h3>
                <div className="space-y-3">
                  {article.enhancedVersions.map((enhanced) => (
                    <Link
                      key={enhanced.id}
                      to={`/article/${enhanced.id}`}
                      className="block p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        <h4 className="font-medium text-gray-900">{enhanced.title}</h4>
                      </div>
                      <p className="text-sm text-gray-600">
                        By {enhanced.author} • {formatDate(enhanced.createdAt)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Enhancement References */}
        {article.enhancementReferences && article.enhancementReferences.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Enhancement References</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-3">
                This enhanced article was created using insights from the following sources:
              </p>
              <ul className="space-y-2">
                {article.enhancementReferences.map((ref, index) => (
                  <li key={index} className="text-sm">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      {ref.title}
                    </a>
                    {ref.author && (
                      <span className="text-gray-600"> by {ref.author}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default ArticlePage