import AdminService from '@/services/admin.service'

export const admin = {
  namespaced: true,
  state: {
    dashboardStats: null,
    users: [],
    courses: [],
    analytics: null,
    settings: null,
    loading: false,
    error: null
  },
  actions: {
    fetchDashboardStats({ commit }) {
      commit('setLoading', true)
      return AdminService.getDashboardStats().then(
        stats => {
          commit('setDashboardStatsSuccess', stats)
          commit('setLoading', false)
          return Promise.resolve(stats)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    fetchUsers({ commit }, params) {
      commit('setLoading', true)
      return AdminService.getUsers(params).then(
        users => {
          commit('setUsersSuccess', users)
          commit('setLoading', false)
          return Promise.resolve(users)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    createUser({ commit }, user) {
      return AdminService.createUser(user).then(
        user => {
          commit('createUserSuccess', user)
          return Promise.resolve(user)
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    updateUser({ commit }, { id, user }) {
      return AdminService.updateUser(id, user).then(
        user => {
          commit('updateUserSuccess', user)
          return Promise.resolve(user)
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    deleteUser({ commit }, id) {
      return AdminService.deleteUser(id).then(
        () => {
          commit('deleteUserSuccess', id)
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    fetchCourses({ commit }, params) {
      commit('setLoading', true)
      return AdminService.getCourses(params).then(
        courses => {
          commit('setCoursesSuccess', courses)
          commit('setLoading', false)
          return Promise.resolve(courses)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    createCourse({ commit }, course) {
      return AdminService.createCourse(course).then(
        course => {
          commit('createCourseSuccess', course)
          return Promise.resolve(course)
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    updateCourse({ commit }, { id, course }) {
      return AdminService.updateCourse(id, course).then(
        course => {
          commit('updateCourseSuccess', course)
          return Promise.resolve(course)
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    deleteCourse({ commit }, id) {
      return AdminService.deleteCourse(id).then(
        () => {
          commit('deleteCourseSuccess', id)
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    fetchAnalytics({ commit }) {
      commit('setLoading', true)
      return AdminService.getAnalytics().then(
        analytics => {
          commit('setAnalyticsSuccess', analytics)
          commit('setLoading', false)
          return Promise.resolve(analytics)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    fetchSettings({ commit }) {
      commit('setLoading', true)
      return AdminService.getSettings().then(
        settings => {
          commit('setSettingsSuccess', settings)
          commit('setLoading', false)
          return Promise.resolve(settings)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    updateSettings({ commit }, settings) {
      return AdminService.updateSettings(settings).then(
        settings => {
          commit('updateSettingsSuccess', settings)
          return Promise.resolve(settings)
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    clearSystemCache({ commit }) {
      return AdminService.clearSystemCache().then(
        () => {
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    optimizeDatabase({ commit }) {
      return AdminService.optimizeDatabase().then(
        () => {
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    backupDatabase({ commit }) {
      return AdminService.backupDatabase().then(
        () => {
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    fetchSystemLogs({ commit }, params) {
      commit('setLoading', true)
      return AdminService.getSystemLogs(params).then(
        logs => {
          commit('setSystemLogsSuccess', logs)
          commit('setLoading', false)
          return Promise.resolve(logs)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    clearSystemLogs({ commit }) {
      return AdminService.clearSystemLogs().then(
        () => {
          commit('clearSystemLogsSuccess')
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    }
  },
  mutations: {
    setDashboardStatsSuccess(state, stats) {
      state.dashboardStats = stats
    },
    setUsersSuccess(state, users) {
      state.users = users
    },
    createUserSuccess(state, user) {
      state.users.unshift(user)
    },
    updateUserSuccess(state, user) {
      const index = state.users.findIndex(u => u.id === user.id)
      if (index !== -1) {
        state.users.splice(index, 1, user)
      }
    },
    deleteUserSuccess(state, id) {
      state.users = state.users.filter(u => u.id !== id)
    },
    setCoursesSuccess(state, courses) {
      state.courses = courses
    },
    createCourseSuccess(state, course) {
      state.courses.unshift(course)
    },
    updateCourseSuccess(state, course) {
      const index = state.courses.findIndex(c => c.id === course.id)
      if (index !== -1) {
        state.courses.splice(index, 1, course)
      }
    },
    deleteCourseSuccess(state, id) {
      state.courses = state.courses.filter(c => c.id !== id)
    },
    setAnalyticsSuccess(state, analytics) {
      state.analytics = analytics
    },
    setSettingsSuccess(state, settings) {
      state.settings = settings
    },
    updateSettingsSuccess(state, settings) {
      state.settings = settings
    },
    setSystemLogsSuccess(state, logs) {
      state.systemLogs = logs
    },
    clearSystemLogsSuccess(state) {
      state.systemLogs = []
    },
    setLoading(state, loading) {
      state.loading = loading
    },
    setError(state, error) {
      state.error = error
    }
  },
  getters: {
    dashboardStats: state => state.dashboardStats,
    users: state => state.users,
    courses: state => state.courses,
    analytics: state => state.analytics,
    settings: state => state.settings,
    isLoading: state => state.loading,
    error: state => state.error
  }
}
