import Vue from 'vue'
import Vuex from 'vuex'
import { auth } from './modules/auth'
import { courses } from './modules/courses'
import { study } from './modules/study'
import { profile } from './modules/profile'
import { chat } from './modules/chat'
import { admin } from './modules/admin'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    auth,
    courses,
    study,
    profile,
    chat,
    admin
  },
  state: {
    loading: false,
    error: null
  },
  mutations: {
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    SET_ERROR(state, error) {
      state.error = error
    }
  },
  actions: {
    setLoading({ commit }, loading) {
      commit('SET_LOADING', loading)
    },
    setError({ commit }, error) {
      commit('SET_ERROR', error)
    },
    clearError({ commit }) {
      commit('SET_ERROR', null)
    }
  },
  getters: {
    loading: state => state.loading,
    error: state => state.error
  }
})
