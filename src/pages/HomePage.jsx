import React, { useState, useEffect } from 'react'
import {
  BarChart3,
  RefreshCw,
  Sparkles,
  FileText,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Zap,
  Eye,
  Settings
} from 'lucide-react'
import ArticleCard from '../components/ArticleCard'
import LoadingSkeleton from '../components/LoadingSkeleton'
import { articlesApi, dashboardApi } from '../services/api'

const HomePage = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})
  const [articles, setArticles] = useState([])
  const [recentActivity, setRecentActivity] = useState([])
  const [enhancementQueue, setEnhancementQueue] = useState([])
  const [syncLoading, setSyncLoading] = useState(false)
  const [selectedArticles, setSelectedArticles] = useState([])
  const [filter, setFilter] = useState('all')

  const filteredArticles = articles.filter(article => {
    if (filter === 'original') return article.isOriginal
    if (filter === 'enhanced') return article.isEnhanced
    return true
  })

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [statsData, articlesData, activityData] = await Promise.all([
        dashboardApi.getStats(),
        articlesApi.getAll({ limit: 20 }),
        dashboardApi.getRecentActivity()
      ])

      setStats(statsData)
      setArticles(articlesData.articles || [])
      setRecentActivity(activityData)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Fetch enhancement queue
  const fetchEnhancementQueue = async () => {
    try {
      const queueData = await dashboardApi.getEnhancementQueue()
      setEnhancementQueue(queueData)
    } catch (error) {
      console.error('Error fetching enhancement queue:', error)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  useEffect(() => {
    if (activeTab === 'enhancement') {
      fetchEnhancementQueue()
    }
  }, [activeTab])

  // Handle sync
  const handleSync = async () => {
    try {
      setSyncLoading(true)
      await dashboardApi.triggerSync()
      setTimeout(() => {
        fetchDashboardData()
        setSyncLoading(false)
      }, 3000) // Simulate sync time
    } catch (error) {
      console.error('Sync failed:', error)
      setSyncLoading(false)
    }
  }

  // Handle batch enhancement
  const [enhancing, setEnhancing] = useState(false)

  const handleBatchEnhancement = async () => {
    if (selectedArticles.length === 0) return

    try {
      setEnhancing(true)
      await dashboardApi.enhanceBatch(selectedArticles)
      setSelectedArticles([])
      // Force refresh data
      await Promise.all([
        fetchDashboardData(),
        fetchEnhancementQueue()
      ])
      alert('Articles queued for enhancement successfully!')
    } catch (error) {
      console.error('Batch enhancement failed:', error)
      alert('Failed to start enhancement process.')
    } finally {
      setEnhancing(false)
    }
  }

  // Format time ago
  const timeAgo = (date) => {
    const now = new Date()
    const diff = now - new Date(date)
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  if (loading) {
    return <LoadingSkeleton type="dashboard" count={1} />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Intelligence Dashboard</h1>
          <p className="text-gray-600 mt-1">AI-powered content analysis and enhancement platform</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleSync}
            disabled={syncLoading}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${syncLoading ? 'animate-spin' : ''}`} />
            {syncLoading ? 'Syncing...' : 'Sync Articles'}
          </button>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Articles</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalArticles || 0}</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {stats.recentArticles || 0} added today
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Enhanced Articles</p>
              <p className="text-3xl font-bold text-gray-900">{stats.enhancedArticles || 0}</p>
            </div>
            <Sparkles className="h-8 w-8 text-purple-600" />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {stats.enhancementRate || 0}% enhancement rate
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-3xl font-bold text-gray-900">{stats.successRate || 0}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
          <p className="text-sm text-green-600 mt-2">
            <CheckCircle className="h-4 w-4 inline mr-1" />
            Performing well
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Last Sync</p>
              <p className="text-lg font-semibold text-gray-900">
                {stats.lastSync ? timeAgo(stats.lastSync) : 'Never'}
              </p>
            </div>
            <Clock className="h-8 w-8 text-orange-600" />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            BeyondChats Blog
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', label: 'Content Library', icon: FileText },
            { id: 'enhancement', label: 'Enhancement Lab', icon: Sparkles },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <tab.icon className="h-5 w-5 mr-2" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleSync}
                className="flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Sync New Articles
              </button>
              <button
                onClick={() => setActiveTab('enhancement')}
                className="flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Enhance Articles
              </button>
              <button className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Reports
              </button>
            </div>
          </div>

          {/* Articles Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Articles</h3>
              <div className="flex items-center space-x-2">
                <select
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All Articles</option>
                  <option value="original">Original Only</option>
                  <option value="enhanced">Enhanced Only</option>
                </select>
              </div>
            </div>

            {articles.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No articles yet</h3>
                <p className="text-gray-600 mb-4">Start by syncing articles from BeyondChats</p>
                <button
                  onClick={handleSync}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Sync Your First Articles
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'enhancement' && (
        <div className="space-y-6">
          {/* Enhancement Queue */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Enhancement Queue</h3>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">
                  {selectedArticles.length} selected
                </span>
                <button
                  onClick={handleBatchEnhancement}
                  disabled={selectedArticles.length === 0 || enhancing}
                  className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
                >
                  <Zap className={`h-4 w-4 mr-2 ${enhancing ? 'animate-pulse' : ''}`} />
                  {enhancing ? 'Enhancing...' : 'Enhance Selected'}
                </button>
              </div>
            </div>

            {enhancementQueue.length === 0 ? (
              <div className="text-center py-8">
                <Sparkles className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">No articles pending enhancement</p>
              </div>
            ) : (
              <div className="space-y-3">
                {enhancementQueue.map((article) => (
                  <div key={article.id} className="flex items-center p-4 border border-gray-200 rounded-lg">
                    <input
                      type="checkbox"
                      checked={selectedArticles.includes(article.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedArticles([...selectedArticles, article.id])
                        } else {
                          setSelectedArticles(selectedArticles.filter(id => id !== article.id))
                        }
                      }}
                      className="mr-4"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{article.title}</h4>
                      <p className="text-sm text-gray-600">By {article.author} • {timeAgo(article.createdAt)}</p>
                    </div>
                    <button className="flex items-center px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200">
                      <Eye className="h-4 w-4 mr-1" />
                      Preview
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold mb-4">Performance Analytics</h3>
            <div className="text-center py-12">
              <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">Analytics Coming Soon</h4>
              <p className="text-gray-600">
                Detailed performance metrics and insights will be available here
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage