import apiClient from './api'

export default {
  // 获取所有课程
  getAllCourses(params = {}) {
    return apiClient.get('/courses', { params })
  },
  
  // 获取单个课程详情
  getCourseById(id) {
    return apiClient.get(`/courses/${id}`)
  },
  
  // 创建新课程
  createCourse(courseData) {
    return apiClient.post('/courses', courseData)
  },
  
  // 更新课程
  updateCourse(id, courseData) {
    return apiClient.put(`/courses/${id}`, courseData)
  },
  
  // 删除课程
  deleteCourse(id) {
    return apiClient.delete(`/courses/${id}`)
  },
  
  // 获取课程章节
  getCourseChapters(courseId) {
    return apiClient.get(`/courses/${courseId}/chapters`)
  },
  
  // 创建课程章节
  createChapter(courseId, chapterData) {
    return apiClient.post(`/courses/${courseId}/chapters`, chapterData)
  },
  
  // 更新课程章节
  updateChapter(courseId, chapterId, chapterData) {
    return apiClient.put(`/courses/${courseId}/chapters/${chapterId}`, chapterData)
  },
  
  // 删除课程章节
  deleteChapter(courseId, chapterId) {
    return apiClient.delete(`/courses/${courseId}/chapters/${chapterId}`)
  },
  
  // 获取课程内容
  getCourseContent(courseId, contentId) {
    return apiClient.get(`/courses/${courseId}/contents/${contentId}`)
  },
  
  // 创建课程内容
  createContent(courseId, contentData) {
    return apiClient.post(`/courses/${courseId}/contents`, contentData)
  },
  
  // 更新课程内容
  updateContent(courseId, contentId, contentData) {
    return apiClient.put(`/courses/${courseId}/contents/${contentId}`, contentData)
  },
  
  // 删除课程内容
  deleteContent(courseId, contentId) {
    return apiClient.delete(`/courses/${courseId}/contents/${contentId}`)
  },
  
  // 获取用户课程进度
  getUserCourseProgress(courseId) {
    return apiClient.get(`/courses/${courseId}/progress`)
  },
  
  // 更新用户课程进度
  updateUserCourseProgress(courseId, progressData) {
    return apiClient.post(`/courses/${courseId}/progress`, progressData)
  },
  
  // 获取热门课程
  getPopularCourses() {
    return apiClient.get('/courses/popular')
  },
  
  // 获取推荐课程
  getRecommendedCourses() {
    return apiClient.get('/courses/recommended')
  },
  
  // 搜索课程
  searchCourses(query) {
    return apiClient.get('/courses/search', { params: { q: query } })
  },
  
  // 获取课程评论
  getCourseReviews(courseId) {
    return apiClient.get(`/courses/${courseId}/reviews`)
  },
  
  // 添加课程评论
  addCourseReview(courseId, reviewData) {
    return apiClient.post(`/courses/${courseId}/reviews`, reviewData)
  },
  
  // 获取课程分类
  getCourseCategories() {
    return apiClient.get('/courses/categories')
  },
  
  // 获取分类下的课程
  getCoursesByCategory(categoryId) {
    return apiClient.get(`/courses/categories/${categoryId}`)
  }
}
