import apiClient from './api'

export default {
  // 获取仪表盘统计数据
  getDashboardStats() {
    return apiClient.get('/admin/dashboard')
  },
  
  // 用户管理相关
  getUsers(params = {}) {
    return apiClient.get('/admin/users', { params })
  },
  
  getUserById(id) {
    return apiClient.get(`/admin/users/${id}`)
  },
  
  createUser(userData) {
    return apiClient.post('/admin/users', userData)
  },
  
  updateUser(id, userData) {
    return apiClient.put(`/admin/users/${id}`, userData)
  },
  
  deleteUser(id) {
    return apiClient.delete(`/admin/users/${id}`)
  },
  
  // 课程管理相关
  getCourses(params = {}) {
    return apiClient.get('/admin/courses', { params })
  },
  
  getCourseById(id) {
    return apiClient.get(`/admin/courses/${id}`)
  },
  
  createCourse(courseData) {
    return apiClient.post('/admin/courses', courseData)
  },
  
  updateCourse(id, courseData) {
    return apiClient.put(`/admin/courses/${id}`, courseData)
  },
  
  deleteCourse(id) {
    return apiClient.delete(`/admin/courses/${id}`)
  },
  
  // 内容审核相关
  getPendingContent(params = {}) {
    return apiClient.get('/admin/content/pending', { params })
  },
  
  approveContent(contentId) {
    return apiClient.post(`/admin/content/${contentId}/approve`)
  },
  
  rejectContent(contentId, reason) {
    return apiClient.post(`/admin/content/${contentId}/reject`, { reason })
  },
  
  // 数据分析相关
  getUserGrowthStats(params = {}) {
    return apiClient.get('/admin/analytics/user-growth', { params })
  },
  
  getCourseStats(params = {}) {
    return apiClient.get('/admin/analytics/courses', { params })
  },
  
  getStudyStats(params = {}) {
    return apiClient.get('/admin/analytics/study', { params })
  },
  
  getSystemStats() {
    return apiClient.get('/admin/analytics/system')
  },
  
  // 系统设置相关
  getSystemSettings() {
    return apiClient.get('/admin/settings')
  },
  
  updateSystemSettings(settings) {
    return apiClient.put('/admin/settings', settings)
  },
  
  // 系统日志相关
  getSystemLogs(params = {}) {
    return apiClient.get('/admin/logs', { params })
  },
  
  // 公告管理相关
  getAnnouncements(params = {}) {
    return apiClient.get('/admin/announcements', { params })
  },
  
  createAnnouncement(announcementData) {
    return apiClient.post('/admin/announcements', announcementData)
  },
  
  updateAnnouncement(id, announcementData) {
    return apiClient.put(`/admin/announcements/${id}`, announcementData)
  },
  
  deleteAnnouncement(id) {
    return apiClient.delete(`/admin/announcements/${id}`)
  },
  
  // 反馈管理相关
  getFeedback(params = {}) {
    return apiClient.get('/admin/feedback', { params })
  },
  
  getFeedbackById(id) {
    return apiClient.get(`/admin/feedback/${id}`)
  },
  
  respondToFeedback(id, response) {
    return apiClient.post(`/admin/feedback/${id}/respond`, { response })
  },
  
  deleteFeedback(id) {
    return apiClient.delete(`/admin/feedback/${id}`)
  }
}
