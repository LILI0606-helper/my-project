import axios from 'axios'
import { io } from 'socket.io-client'

const API_URL = '/api/chat/'
let socket = null

class ChatService {
  // 初始化Socket连接
  initSocket(userId) {
    socket = io(process.env.VUE_APP_SOCKET_URL, {
      auth: {
        userId
      }
    })
    return socket
  }

  // 获取Socket实例
  getSocket() {
    return socket
  }

  // 获取聊天列表
  getChatList() {
    return axios.get(API_URL + 'list')
  }

  // 获取特定聊天记录
  getChatHistory(chatId, page = 1, limit = 20) {
    return axios.get(API_URL + `history/${chatId}`, {
      params: { page, limit }
    })
  }

  // 发送消息
  sendMessage(messageData) {
    return axios.post(API_URL + 'send', messageData)
  }

  // 创建新聊天
  createChat(participantIds) {
    return axios.post(API_URL + 'create', { participantIds })
  }

  // 加入聊天室
  joinChatRoom(chatId) {
    if (socket) {
      socket.emit('join-room', chatId)
    }
  }

  // 离开聊天室
  leaveChatRoom(chatId) {
    if (socket) {
      socket.emit('leave-room', chatId)
    }
  }

  // 标记消息为已读
  markAsRead(messageIds) {
    return axios.put(API_URL + 'read', { messageIds })
  }

  // 获取未读消息数量
  getUnreadCount() {
    return axios.get(API_URL + 'unread-count')
  }

  // 删除消息
  deleteMessage(messageId) {
    return axios.delete(API_URL + `message/${messageId}`)
  }

  // 断开Socket连接
  disconnectSocket() {
    if (socket) {
      socket.disconnect()
      socket = null
    }
  }
}

export default new ChatService()
