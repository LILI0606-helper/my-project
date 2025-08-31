import apiClient from './api'

export default {
  // 用户登录
  login(credentials) {
    return apiClient.post('/auth/login', credentials)
  },
  
  // 用户注册
  register(userData) {
    return apiClient.post('/auth/register', userData)
  },
  
  // 用户登出
  logout() {
    return apiClient.post('/auth/logout')
  },
  
  // 获取当前用户信息
  getCurrentUser() {
    return apiClient.get('/auth/me')
  },
  
  // 刷新token
  refreshToken() {
    return apiClient.post('/auth/refresh')
  },
  
  // 重置密码请求
  requestPasswordReset(email) {
    return apiClient.post('/auth/forgot-password', { email })
  },
  
  // 重置密码
  resetPassword(token, password) {
    return apiClient.post('/auth/reset-password', { token, password })
  },
  
  // 更改密码
  changePassword(currentPassword, newPassword) {
    return apiClient.post('/auth/change-password', { currentPassword, newPassword })
  },
  
  // 更新用户资料
  updateProfile(userData) {
    return apiClient.put('/auth/profile', userData)
  },
  
  // 上传用户头像
  uploadAvatar(formData) {
    return apiClient.post('/auth/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}
