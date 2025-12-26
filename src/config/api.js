// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export const API_ENDPOINTS = {
  articles: `${API_BASE_URL}/api/articles`,
  articlesLatest: `${API_BASE_URL}/api/articles/latest`,
  scrape: `${API_BASE_URL}/api/scrape`,
  scrapeSuggestions: `${API_BASE_URL}/api/scrape/suggestions`,
  dashboard: `${API_BASE_URL}/api/dashboard`,
  dashboardStats: `${API_BASE_URL}/api/dashboard/stats`,
  dashboardActivity: `${API_BASE_URL}/api/dashboard/recent-activity`,
  dashboardSync: `${API_BASE_URL}/api/dashboard/sync`,
  dashboardEnhanceBatch: `${API_BASE_URL}/api/dashboard/enhance-batch`,
  dashboardQueue: `${API_BASE_URL}/api/dashboard/enhancement-queue`,
  health: `${API_BASE_URL}/health`
}

export default API_BASE_URL