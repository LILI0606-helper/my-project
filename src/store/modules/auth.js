import AuthService from '@/services/auth'

export default {
  namespaced: true,
  state: {
    user: null,
    token: localStorage.getItem('token') || null,
    isLoggedIn: !!localStorage.getItem('token')
  },
  mutations: {
    SET_USER(state, user) {
      state.user = user
    },
    SET_TOKEN(state, token) {
      state.token = token
      state.isLoggedIn = !!token
      if (token) {
        localStorage.setItem('token', token)
      } else {
        localStorage.removeItem('token')
      }
    },
    CLEAR_AUTH(state) {
      state.user = null
      state.token = null
      state.isLoggedIn = false
      localStorage.removeItem('token')
    }
  },
  actions: {
    async login({ commit }, credentials) {
      try {
        const response = await AuthService.login(credentials)
        commit('SET_TOKEN', response.token)
        commit('SET_USER', response.user)
        return response
      } catch (error) {
        throw error
      }
    },
    async register({ commit }, userData) {
      try {
        const response = await AuthService.register(userData)
        commit('SET_TOKEN', response.token)
        commit('SET_USER', response.user)
        return response
      } catch (error) {
        throw error
      }
    },
    async logout({ commit }) {
      try {
        await AuthService.logout()
        commit('CLEAR_AUTH')
      } catch (error) {
        commit('CLEAR_AUTH')
        throw error
      }
    },
    async fetchUser({ commit, state }) {
      if (!state.token) return
      
      try {
        const user = await AuthService.getCurrentUser()
        commit('SET_USER', user)
        return user
      } catch (error) {
        commit('CLEAR_AUTH')
        throw error
      }
    }
  },
  getters: {
    user: state => state.user,
    token: state => state.token,
    isLoggedIn: state => state.isLoggedIn,
    isAdmin: state => state.user && state.user.role === 'admin',
    username: state => state.user ? state.user.username : '',
    userId: state => state.user ? state.user.id : null
  }
}
