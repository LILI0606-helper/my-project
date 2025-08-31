import apiClient from './api'

export default {
  // AI押题相关
  getAIPredictions(subject) {
    return apiClient.get('/study/ai/predictions', { params: { subject } })
  },
  
  submitAIAnswer(questionId, answer) {
    return apiClient.post('/study/ai/answer', { questionId, answer })
  },
  
  // 扫描学习相关
  scanQuestion(imageData) {
    return apiClient.post('/study/scan/question', { imageData })
  },
  
  getScanResult(scanId) {
    return apiClient.get(`/study/scan/result/${scanId}`)
  },
  
  // 背诵模式相关
  getReciteCards(subject) {
    return apiClient.get('/study/recite/cards', { params: { subject } })
  },
  
  submitReciteResult(cardId, result) {
    return apiClient.post('/study/recite/result', { cardId, result })
  },
  
  // 团队学习相关
  getStudyTeams() {
    return apiClient.get('/study/team/teams')
  },
  
  createTeam(teamData) {
    return apiClient.post('/study/team/create', teamData)
  },
  
  joinTeam(teamId) {
    return apiClient.post(`/study/team/${teamId}/join`)
  },
  
  leaveTeam(teamId) {
    return apiClient.post(`/study/team/${teamId}/leave`)
  },
  
  getTeamDetails(teamId) {
    return apiClient.get(`/study/team/${teamId}`)
  },
  
  getTeamSessions(teamId) {
    return apiClient.get(`/study/team/${teamId}/sessions`)
  },
  
  createTeamSession(teamId, sessionData) {
    return apiClient.post(`/study/team/${teamId}/sessions`, sessionData)
  },
  
  joinTeamSession(teamId, sessionId) {
    return apiClient.post(`/study/team/${teamId}/sessions/${sessionId}/join`)
  },
  
  // 内容上传相关
  uploadContent(formData) {
    return apiClient.post('/study/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },
  
  // 学习统计相关
  getStudyStats() {
    return apiClient.get('/study/stats')
  },
  
  getDailyStudyStats(date) {
    return apiClient.get('/study/stats/daily', { params: { date } })
  },
  
  getWeeklyStudyStats() {
    return apiClient.get('/study/stats/weekly')
  },
  
  getMonthlyStudyStats() {
    return apiClient.get('/study/stats/monthly')
  },
  
  // 学习笔记相关
  getNotes(params = {}) {
    return apiClient.get('/study/notes', { params })
  },
  
  createNote(noteData) {
    return apiClient.post('/study/notes', noteData)
  },
  
  updateNote(noteId, noteData) {
    return apiClient.put(`/study/notes/${noteId}`, noteData)
  },
  
  deleteNote(noteId) {
    return apiClient.delete(`/study/notes/${noteId}`)
  },
  
  // 收藏相关
  getFavorites(params = {}) {
    return apiClient.get('/study/favorites', { params })
  },
  
  addFavorite(favoriteData) {
    return apiClient.post('/study/favorites', favoriteData)
  },
  
  removeFavorite(favoriteId) {
    return apiClient.delete(`/study/favorites/${favoriteId}`)
  }
}
