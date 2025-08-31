import StudyService from '@/services/study.service'

export const study = {
  namespaced: true,
  state: {
    aiQuestions: [],
    scanResults: [],
    reciteCards: [],
    teams: [],
    currentTeam: null,
    loading: false,
    error: null
  },
  actions: {
    generateAIQuestions({ commit }, params) {
      commit('setLoading', true)
      return StudyService.generateAIQuestions(params).then(
        questions => {
          commit('setAIQuestionsSuccess', questions)
          commit('setLoading', false)
          return Promise.resolve(questions)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    submitAIAnswers({ commit }, data) {
      return StudyService.submitAIAnswers(data).then(
        result => {
          return Promise.resolve(result)
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    markQuestion({ commit }, questionId) {
      return StudyService.markQuestion(questionId).then(
        () => {
          commit('markQuestionSuccess', questionId)
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    scanImage({ commit }, formData) {
      commit('setLoading', true)
      return StudyService.scanImage(formData).then(
        result => {
          commit('setScanResultSuccess', result)
          commit('setLoading', false)
          return Promise.resolve(result)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    saveScanResult({ commit }, data) {
      return StudyService.saveScanResult(data).then(
        () => {
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    getReciteCards({ commit }, params) {
      commit('setLoading', true)
      return StudyService.getReciteCards(params).then(
        cards => {
          commit('setReciteCardsSuccess', cards)
          commit('setLoading', false)
          return Promise.resolve(cards)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    submitReciteResult({ commit }, data) {
      return StudyService.submitReciteResult(data).then(
        () => {
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    fetchTeams({ commit }) {
      commit('setLoading', true)
      return StudyService.getTeams().then(
        teams => {
          commit('setTeamsSuccess', teams)
          commit('setLoading', false)
          return Promise.resolve(teams)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    createTeam({ commit }, team) {
      return StudyService.createTeam(team).then(
        team => {
          commit('createTeamSuccess', team)
          return Promise.resolve(team)
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    joinTeam({ commit }, teamId) {
      return StudyService.joinTeam(teamId).then(
        () => {
          commit('joinTeamSuccess', teamId)
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    leaveTeam({ commit }, teamId) {
      return StudyService.leaveTeam(teamId).then(
        () => {
          commit('leaveTeamSuccess', teamId)
          return Promise.resolve()
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    fetchTeamDetails({ commit }, teamId) {
      commit('setLoading', true)
      return StudyService.getTeamDetails(teamId).then(
        team => {
          commit('setTeamDetailsSuccess', team)
          commit('setLoading', false)
          return Promise.resolve(team)
        },
        error => {
          commit('setError', error)
          commit('setLoading', false)
          return Promise.reject(error)
        }
      )
    },
    createSession({ commit }, session) {
      return StudyService.createSession(session).then(
        session => {
          commit('createSessionSuccess', session)
          return Promise.resolve(session)
        },
        error => {
          return Promise.reject(error)
        }
      )
    },
    uploadResource({ commit }, data) {
      return StudyService.uploadResource(data).then(
        resource => {
          commit('uploadResourceSuccess', resource)
          return Promise.resolve(resource)
        },
        error => {
          return Promise.reject(error)
        }
      )
    }
  },
  mutations: {
    setAIQuestionsSuccess(state, questions) {
      state.aiQuestions = questions
    },
    setScanResultSuccess(state, result) {
      state.scanResults.unshift(result)
    },
    setReciteCardsSuccess(state, cards) {
      state.reciteCards = cards
    },
    setTeamsSuccess(state, teams) {
      state.teams = teams
    },
    createTeamSuccess(state, team) {
      state.teams.unshift(team)
    },
    joinTeamSuccess(state, teamId) {
      const team = state.teams.find(t => t.id === teamId)
      if (team) {
        team.isMember = true
        team.memberCount++
      }
      if (state.currentTeam && state.currentTeam.id === teamId) {
        state.currentTeam.isMember = true
        state.currentTeam.memberCount++
      }
    },
    leaveTeamSuccess(state, teamId) {
      const team = state.teams.find(t => t.id === teamId)
      if (team) {
        team.isMember = false
        team.memberCount--
      }
      if (state.currentTeam && state.currentTeam.id === teamId) {
        state.currentTeam.isMember = false
        state.currentTeam.memberCount--
      }
    },
    setTeamDetailsSuccess(state, team) {
      state.currentTeam = team
    },
    createSessionSuccess(state, session) {
      if (state.currentTeam) {
        state.currentTeam.sessions.unshift(session)
        state.currentTeam.sessionCount++
      }
    },
    uploadResourceSuccess(state, resource) {
      if (state.currentTeam) {
        state.currentTeam.resources.unshift(resource)
        state.currentTeam.resourceCount++
      }
    },
    markQuestionSuccess(state, questionId) {
      const question = state.aiQuestions.find(q => q.id === questionId)
      if (question) {
        question.marked = true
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
    aiQuestions: state => state.aiQuestions,
    scanResults: state => state.scanResults,
    reciteCards: state => state.reciteCards,
    teams: state => state.teams,
    currentTeam: state => state.currentTeam,
    isLoading: state => state.loading,
    error: state => state.error,
    myTeams: state => state.teams.filter(t => t.isMember),
    recommendedTeams: state => state.teams.filter(t => t.isRecommended)
  }
}
