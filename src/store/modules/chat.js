// src/store/modules/chat.js
import ChatService from '@/services/chat.service'

export const chat = {
  namespaced: true,
  state: {
    conversations: [],
    currentConversation: null,
    messages: {},
    onlineUsers: [],
    unreadCounts: {},
    loading: false,
    error: null
  },
  actions: {
    fetchConversations({ commit }) {
      commit('setLoading', true)
      return ChatService.getConversations().then(
        conversations => {
          commit('setConversations', conversations)
          commit('setLoading', false)
          return Promise.resolve(conversations)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchConversationById({ commit }, id) {
      commit('setLoading', true)
      return ChatService.getConversationById(id).then(
        conversation => {
          commit('setCurrentConversation', conversation)
          commit('setLoading', false)
          return Promise.resolve(conversation)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchMessages({ commit }, conversationId) {
      commit('setLoading', true)
      return ChatService.getMessages(conversationId).then(
        messages => {
          commit('setMessages', { conversationId, messages })
          commit('setLoading', false)
          return Promise.resolve(messages)
        },
        error => {
          commit('setLoading', false)
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    sendMessage({ commit }, { conversationId, content, attachments }) {
      return ChatService.sendMessage(conversationId, content, attachments).then(
        message => {
          commit('addMessage', { conversationId, message })
          return Promise.resolve(message)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    createConversation({ commit }, { participants, isGroup, name, avatar }) {
      return ChatService.createConversation(participants, isGroup, name, avatar).then(
        conversation => {
          commit('addConversation', conversation)
          return Promise.resolve(conversation)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    updateConversation({ commit }, { id, name, avatar }) {
      return ChatService.updateConversation(id, name, avatar).then(
        conversation => {
          commit('updateConversationInList', conversation)
          if (state.currentConversation && state.currentConversation.id === id) {
            commit('setCurrentConversation', conversation)
          }
          return Promise.resolve(conversation)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    addParticipant({ commit }, { conversationId, userId }) {
      return ChatService.addParticipant(conversationId, userId).then(
        conversation => {
          commit('updateConversationInList', conversation)
          if (state.currentConversation && state.currentConversation.id === conversationId) {
            commit('setCurrentConversation', conversation)
          }
          return Promise.resolve(conversation)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    removeParticipant({ commit }, { conversationId, userId }) {
      return ChatService.removeParticipant(conversationId, userId).then(
        conversation => {
          commit('updateConversationInList', conversation)
          if (state.currentConversation && state.currentConversation.id === conversationId) {
            commit('setCurrentConversation', conversation)
          }
          return Promise.resolve(conversation)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    markAsRead({ commit }, conversationId) {
      return ChatService.markAsRead(conversationId).then(
        () => {
          commit('markConversationAsRead', conversationId)
          return Promise.resolve()
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    fetchOnlineUsers({ commit }) {
      return ChatService.getOnlineUsers().then(
        users => {
          commit('setOnlineUsers', users)
          return Promise.resolve(users)
        },
        error => {
          commit('setError', error.toString())
          return Promise.reject(error)
        }
      )
    },
    // 用于处理实时消息
    receiveMessage({ commit }, { conversationId, message }) {
      commit('addMessage', { conversationId, message })
      // 如果不是当前对话，增加未读计数
      if (state.currentConversation && state.currentConversation.id !== conversationId) {
        commit('incrementUnreadCount', conversationId)
      }
    },
    // 用于处理用户上线/下线状态变化
    updateUserOnlineStatus({ commit }, { userId, isOnline }) {
      commit('updateUserOnlineStatus', { userId, isOnline })
    }
  },
  mutations: {
    setConversations(state, conversations) {
      state.conversations = conversations
    },
    setCurrentConversation(state, conversation) {
      state.currentConversation = conversation
    },
    setMessages(state, { conversationId, messages }) {
      state.messages = {
        ...state.messages,
        [conversationId]: messages
      }
    },
    addMessage(state, { conversationId, message }) {
      if (!state.messages[conversationId]) {
        state.messages[conversationId] = []
      }
      state.messages[conversationId].push(message)
      
      // 更新对话的最后一条消息和时间
      const conversation = state.conversations.find(c => c.id === conversationId)
      if (conversation) {
        conversation.lastMessage = message.content
        conversation.lastMessageTime = message.timestamp
        // 将对话移到列表顶部
        state.conversations = state.conversations.filter(c => c.id !== conversationId)
        state.conversations.unshift(conversation)
      }
    },
    addConversation(state, conversation) {
      state.conversations.unshift(conversation)
    },
    updateConversationInList(state, updatedConversation) {
      const index = state.conversations.findIndex(c => c.id === updatedConversation.id)
      if (index !== -1) {
        state.conversations.splice(index, 1, updatedConversation)
      }
    },
    setOnlineUsers(state, users) {
      state.onlineUsers = users
    },
    updateUserOnlineStatus(state, { userId, isOnline }) {
      const index = state.onlineUsers.findIndex(u => u.id === userId)
      if (isOnline && index === -1) {
        state.onlineUsers.push(userId)
      } else if (!isOnline && index !== -1) {
        state.onlineUsers.splice(index, 1)
      }
    },
    markConversationAsRead(state, conversationId) {
      state.unreadCounts = {
        ...state.unreadCounts,
        [conversationId]: 0
      }
    },
    incrementUnreadCount(state, conversationId) {
      state.unreadCounts = {
        ...state.unreadCounts,
        [conversationId]: (state.unreadCounts[conversationId] || 0) + 1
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
    allConversations: state => state.conversations,
    currentConversation: state => state.currentConversation,
    messages: state => conversationId => state.messages[conversationId] || [],
    onlineUsers: state => state.onlineUsers,
    unreadCount: state => conversationId => state.unreadCounts[conversationId] || 0,
    totalUnreadCount: state => {
      return Object.values(state.unreadCounts).reduce((sum, count) => sum + count, 0)
    },
    isLoading: state => state.loading,
    error: state => state.error
  }
}
