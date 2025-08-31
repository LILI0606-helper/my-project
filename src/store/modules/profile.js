// src/store/modules/profile.js
import ProfileService from '@/services/profile.service'

export const profile = {
  namespaced: true,
  state: {
    userProfile: null,
    userStats: {
      totalHours: 0,
      completedCourses: 0,
      points: 0,
      streak: 0
    },
    achievements: [],
    learningProgress: [],
    studyTimeData: [],
    loading: false,
    error: null
  },
  actions: {
    fetchUserProfile({ commit }) {
      commit('setLoading', true)
      return ProfileService.getUserProfile().then(
        profile => {
          commit('setUserProfile', profile)
          commit('setLoading', false)
          return Promise.resolve(profile)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    updateUserProfile({ commit }, profileData) {
      return ProfileService.updateUserProfile(profileData).then(
        updatedProfile => {
          commit('setUserProfile', updatedProfile)
          return Promise.resolve(updatedProfile)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    uploadAvatar({ commit }, formData) {
      return ProfileService.uploadAvatar(formData).then(
        avatarUrl => {
          commit('updateUserAvatar', avatarUrl)
          return Promise.resolve(avatarUrl)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchUserStats({ commit }) {
      commit('setLoading', true)
      return ProfileService.getUserStats().then(
        stats => {
          commit('setUserStats', stats)
          commit('setLoading', false)
          return Promise.resolve(stats)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchAchievements({ commit }) {
      commit('setLoading', true)
      return ProfileService.getAchievements().then(
        achievements => {
          commit('setAchievements', achievements)
          commit('setLoading', false)
          return Promise.resolve(achievements)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchLearningProgress({ commit }) {
      commit('setLoading', true)
      return ProfileService.getLearningProgress().then(
        progress => {
          commit('setLearningProgress', progress)
          commit('setLoading', false)
          return Promise.resolve(progress)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchStudyTimeData({ commit }, period = 'week') {
      commit('setLoading', true)
      return ProfileService.getStudyTimeData(period).then(
        data => {
          commit('setStudyTimeData', data)
          commit('setLoading', false)
          return Promise.resolve(data)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    changePassword({ commit }, passwordData) {
      return ProfileService.changePassword(passwordData).then(
        response => {
          return Promise.resolve(response)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    updateNotificationSettings({ commit }, settings) {
      return ProfileService.updateNotificationSettings(settings).then(
        updatedSettings => {
          commit('updateNotificationSettings', updatedSettings)
          return Promise.resolve(updatedSettings)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    }
  },
  mutations: {
    setUserProfile(state, profile) {
      state.userProfile = profile
    },
    updateUserAvatar(state, avatarUrl) {
      if (state.userProfile) {
        state.userProfile.avatar = avatarUrl
      }
    },
    setUserStats(state, stats) {
      state.userStats = stats
    },
    setAchievements(state, achievements) {
      state.achievements = achievements
    },
    setLearningProgress(state, progress) {
      state.learningProgress = progress
    },
    setStudyTimeData(state, data) {
      state.studyTimeData = data
    },
    updateNotificationSettings(state, settings) {
      if (state.userProfile) {
        state.userProfile.notificationSettings = settings
      }
    },
    setLoading(state, loading) {
      state.loading = loading
    },
    setError(state, error) {
      state.error = error
    }
  },
  getters: {
    userProfile: state => state.userProfile,
    userStats: state => state.userStats,
    achievements: state => state.achievements,
    unlockedAchievements: state => state.achievements.filter(a => a.unlocked),
    lockedAchievements: state => state.achievements.filter(a => !a.unlocked),
    learningProgress: state => state.learningProgress,
    studyTimeData: state => state.studyTimeData,
    isLoading: state => state.loading,
    error: state => state.error
  }
}
