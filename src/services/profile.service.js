import axios from 'axios'

const API_URL = '/api/profile/'

class ProfileService {
  // 获取用户档案信息
  getProfile() {
    return axios.get(API_URL + 'current')
  }

  // 更新用户档案信息
  updateProfile(profileData) {
    return axios.put(API_URL + 'update', profileData)
  }

  // 上传用户头像
  uploadAvatar(formData) {
    return axios.post(API_URL + 'avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }

  // 修改密码
  changePassword(passwordData) {
    return axios.post(API_URL + 'change-password', passwordData)
  }

  // 获取学习进度
  getLearningProgress() {
    return axios.get(API_URL + 'progress')
  }

  // 获取成就徽章
  getAchievements() {
    return axios.get(API_URL + 'achievements')
  }
}

export default new ProfileService()
