import { API_ENDPOINTS } from '../config/api'

// Generic API request function
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('API request failed:', error)
    throw error
  }
}

// Articles API
export const articlesApi = {
  // Get all articles with optional query parameters
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    const url = queryString ? `${API_ENDPOINTS.articles}?${queryString}` : API_ENDPOINTS.articles
    return apiRequest(url)
  },

  // Get latest article
  getLatest: async () => {
    return apiRequest(API_ENDPOINTS.articlesLatest)
  },

  // Get single article by ID
  getById: async (id) => {
    return apiRequest(`${API_ENDPOINTS.articles}/${id}`)
  },

  // Create new article
  create: async (articleData) => {
    return apiRequest(API_ENDPOINTS.articles, {
      method: 'POST',
      body: JSON.stringify(articleData),
    })
  },

  // Update article
  update: async (id, articleData) => {
    return apiRequest(`${API_ENDPOINTS.articles}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(articleData),
    })
  },

  // Delete article
  delete: async (id) => {
    return apiRequest(`${API_ENDPOINTS.articles}/${id}`, {
      method: 'DELETE',
    })
  },

  // Create enhanced version of article
  enhance: async (id, enhancedData) => {
    return apiRequest(`${API_ENDPOINTS.articles}/${id}/enhance`, {
      method: 'POST',
      body: JSON.stringify(enhancedData),
    })
  },
}

// Dashboard API
export const dashboardApi = {
  // Get dashboard statistics
  getStats: async () => {
    return apiRequest(API_ENDPOINTS.dashboardStats)
  },

  // Get recent activity
  getRecentActivity: async () => {
    return apiRequest(API_ENDPOINTS.dashboardActivity)
  },

  // Trigger background sync
  triggerSync: async () => {
    return apiRequest(API_ENDPOINTS.dashboardSync, {
      method: 'POST'
    })
  },

  // Enhance multiple articles
  enhanceBatch: async (articleIds) => {
    return apiRequest(API_ENDPOINTS.dashboardEnhanceBatch, {
      method: 'POST',
      body: JSON.stringify({ articleIds })
    })
  },

  // Get enhancement queue
  getEnhancementQueue: async () => {
    return apiRequest(API_ENDPOINTS.dashboardQueue)
  }
}

// Health check
export const healthApi = {
  check: async () => {
    return apiRequest(API_ENDPOINTS.health)
  },
}

export default {
  articles: articlesApi,
  dashboard: dashboardApi,
  health: healthApi,
}