<template>
    <div class="friend-list">
      <div class="friend-list-header">
        <div class="input-group">
          <input type="text" class="form-control" placeholder="搜索好友..." v-model="searchQuery">
          <button class="btn btn-outline-secondary" type="button">
            <i class="bi bi-search"></i>
          </button>
        </div>
        
        <div class="mt-2">
          <div class="btn-group w-100" role="group">
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'">
              全部好友
            </button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'online' }" @click="activeTab = 'online'">
              在线好友
            </button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'pending' }" @click="activeTab = 'pending'">
              待确认
            </button>
          </div>
        </div>
      </div>
      
      <div class="friend-list-body">
        <div v-if="filteredFriends.length === 0" class="empty-friends">
          <div class="text-center py-5">
            <i class="bi bi-people fa-3x text-muted mb-3"></i>
            <h5>暂无好友</h5>
            <p class="text-muted">添加好友开始聊天</p>
            <button class="btn btn-primary" @click="showAddFriendModal">
              <i class="bi bi-person-plus"></i> 添加好友
            </button>
          </div>
        </div>
        
        <div v-else>
          <div v-for="friend in filteredFriends" :key="friend.id" 
               class="friend-item" 
               :class="{ active: selectedFriend && selectedFriend.id === friend.id }"
               @click="selectFriend(friend)">
            <div class="friend-avatar">
              <img :src="friend.avatar" class="rounded-circle" alt="头像" width="40">
              <span class="status-indicator" :class="friend.status"></span>
            </div>
            <div class="friend-info flex-grow-1">
              <div class="friend-name">{{ friend.name }}</div>
              <div class="friend-last-message text-truncate">{{ friend.lastMessage || '暂无消息' }}</div>
            </div>
            <div class="friend-meta">
              <div class="friend-time">{{ formatTime(friend.lastMessageTime) }}</div>
              <span class="badge bg-danger rounded-pill" v-if="friend.unreadCount">{{ friend.unreadCount }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 添加好友模态框 -->
      <div class="modal fade" id="addFriendModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">添加好友</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="addFriend">
                <div class="mb-3">
                  <label for="friend-search" class="form-label">搜索用户</label>
                  <div class="input-group">
                    <input type="text" class="form-control" id="friend-search" v-model="friendSearchQuery" placeholder="输入用户名或邮箱">
                    <button class="btn btn-primary" type="submit">搜索</button>
                  </div>
                </div>
              </form>
              
              <div v-if="searchResults.length > 0" class="search-results">
                <h6>搜索结果</h6>
                <div class="list-group">
                  <div class="list-group-item" v-for="user in searchResults" :key="user.id">
                    <div class="d-flex align-items-center">
                      <img :src="user.avatar" class="rounded-circle me-2" alt="头像" width="40">
                      <div class="flex-grow-1">
                        <div class="fw-bold">{{ user.name }}</div>
                        <div class="text-muted small">{{ user.email }}</div>
                      </div>
                      <button class="btn btn-sm btn-primary" @click="sendFriendRequest(user)">
                        <i class="bi bi-person-plus"></i> 添加
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 好友请求模态框 -->
      <div class="modal fade" id="friendRequestsModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">好友请求</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div v-if="friendRequests.length === 0" class="text-center py-3">
                <p class="text-muted">暂无好友请求</p>
              </div>
              <div v-else>
                <div class="list-group">
                  <div class="list-group-item" v-for="request in friendRequests" :key="request.id">
                    <div class="d-flex align-items-center">
                      <img :src="request.avatar" class="rounded-circle me-2" alt="头像" width="40">
                      <div class="flex-grow-1">
                        <div class="fw-bold">{{ request.name }}</div>
                        <div class="text-muted small">{{ request.message }}</div>
                      </div>
                      <div>
                        <button class="btn btn-sm btn-success me-1" @click="acceptFriendRequest(request)">
                          <i class="bi bi-check"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" @click="rejectFriendRequest(request)">
                          <i class="bi bi-x"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapActions } from 'vuex'
  import { Modal } from 'bootstrap'
  
  export default {
    name: 'FriendList',
    data() {
      return {
        friends: [
          {
            id: 1,
            name: '张三',
            avatar: 'https://picsum.photos/seed/user1/40/40.jpg',
            status: 'online',
            lastMessage: '好的，明天见！',
            lastMessageTime: new Date(),
            unreadCount: 2
          },
          {
            id: 2,
            name: '李四',
            avatar: 'https://picsum.photos/seed/user2/40/40.jpg',
            status: 'away',
            lastMessage: '这个题目我懂，我来帮你解答',
            lastMessageTime: new Date(Date.now() - 3600000), // 1小时前
            unreadCount: 0
          },
          {
            id: 3,
            name: '王五',
            avatar: 'https://picsum.photos/seed/user3/40/40.jpg',
            status: 'offline',
            lastMessage: '学习资料已经发给你了',
            lastMessageTime: new Date(Date.now() - 86400000), // 1天前
            unreadCount: 1
          },
          {
            id: 4,
            name: '赵六',
            avatar: 'https://picsum.photos/seed/user4/40/40.jpg',
            status: 'online',
            lastMessage: '晚上一起学习吗？',
            lastMessageTime: new Date(Date.now() - 172800000), // 2天前
            unreadCount: 0
          }
        ],
        friendRequests: [
          {
            id: 1,
            name: '钱七',
            avatar: 'https://picsum.photos/seed/user5/40/40.jpg',
            message: '你好，我们可以加个好友吗？'
          },
          {
            id: 2,
            name: '孙八',
            avatar: 'https://picsum.photos/seed/user6/40/40.jpg',
            message: '看到你的学习笔记很棒，希望能交流一下'
          }
        ],
        searchQuery: '',
        activeTab: 'all',
        selectedFriend: null,
        friendSearchQuery: '',
        searchResults: [],
        addFriendModal: null,
        friendRequestsModal: null
      }
    },
    computed: {
      filteredFriends() {
        let result = this.friends
        
        // 根据标签筛选
        if (this.activeTab === 'online') {
          result = result.filter(friend => friend.status === 'online')
        } else if (this.activeTab === 'pending') {
          // 这里应该显示待确认的好友请求，但为了简化，我们显示空列表
          result = []
        }
        
        // 根据搜索词筛选
        if (this.searchQuery) {
          const query = this.searchQuery.toLowerCase()
          result = result.filter(friend => 
            friend.name.toLowerCase().includes(query)
          )
        }
        
        // 按最后消息时间排序
        return result.sort((a, b) => {
          return new Date(b.lastMessageTime) - new Date(a.lastMessageTime)
        })
      }
    },
    methods: {
      ...mapActions('chat', ['searchUsers', 'sendFriendRequest', 'acceptFriendRequest', 'rejectFriendRequest']),
      selectFriend(friend) {
        this.selectedFriend = friend
        this.$emit('select-friend', friend)
        
        // 清除未读消息
        friend.unreadCount = 0
      },
      formatTime(time) {
        const date = new Date(time)
        const now = new Date()
        
        // 如果是今天的消息，只显示时间
        if (date.toDateString() === now.toDateString()) {
          return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        
        // 如果是昨天的消息，显示"昨天"
        const yesterday = new Date(now)
        yesterday.setDate(yesterday.getDate() - 1)
        if (date.toDateString() === yesterday.toDateString()) {
          return '昨天'
        }
        
        // 如果是本周的消息，显示星期几
        const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
        const dayOfWeek = days[date.getDay()]
        const weekAgo = new Date(now)
        weekAgo.setDate(weekAgo.getDate() - 7)
        if (date > weekAgo) {
          return dayOfWeek
        }
        
        // 如果是更早的消息，显示日期
        return `${date.getMonth() + 1}月${date.getDate()}日`
      },
      showAddFriendModal() {
        this.addFriendModal.show()
      },
      showFriendRequestsModal() {
        this.friendRequestsModal.show()
      },
      async addFriend() {
        if (!this.friendSearchQuery.trim()) {
          return
        }
        
        try {
          // 搜索用户
          this.searchResults = await this.searchUsers(this.friendSearchQuery)
        } catch (error) {
          console.error('搜索用户失败:', error)
          this.$store.dispatch('setError', { message: '搜索用户失败', type: 'danger' })
        }
      },
      async sendFriendRequest(user) {
        try {
          await this.sendFriendRequest(user.id)
          
          // 从搜索结果中移除该用户
          this.searchResults = this.searchResults.filter(u => u.id !== user.id)
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '好友请求已发送', type: 'success' })
        } catch (error) {
          console.error('发送好友请求失败:', error)
          this.$store.dispatch('setError', { message: '发送好友请求失败', type: 'danger' })
        }
      },
      async acceptFriendRequest(request) {
        try {
          await this.acceptFriendRequest(request.id)
          
          // 从好友请求列表中移除
          this.friendRequests = this.friendRequests.filter(r => r.id !== request.id)
          
          // 添加到好友列表
          this.friends.push({
            id: request.id,
            name: request.name,
            avatar: request.avatar,
            status: 'online',
            lastMessage: '',
            lastMessageTime: new Date(),
            unreadCount: 0
          })
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '已接受好友请求', type: 'success' })
        } catch (error) {
          console.error('接受好友请求失败:', error)
          this.$store.dispatch('setError', { message: '接受好友请求失败', type: 'danger' })
        }
      },
      async rejectFriendRequest(request) {
        try {
          await this.rejectFriendRequest(request.id)
          
          // 从好友请求列表中移除
          this.friendRequests = this.friendRequests.filter(r => r.id !== request.id)
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '已拒绝好友请求', type: 'success' })
        } catch (error) {
          console.error('拒绝好友请求失败:', error)
          this.$store.dispatch('setError', { message: '拒绝好友请求失败', type: 'danger' })
        }
      }
    },
    mounted() {
      // 初始化模态框
      this.addFriendModal = new Modal(document.getElementById('addFriendModal'))
      this.friendRequestsModal = new Modal(document.getElementById('friendRequestsModal'))
      
      // 如果有待确认的好友请求，显示通知
      if (this.friendRequests.length > 0) {
        this.$store.dispatch('setError', { 
          message: `您有 ${this.friendRequests.length} 个好友请求待确认`, 
          type: 'info',
          action: {
            text: '查看',
            handler: () => this.showFriendRequestsModal()
          }
        })
      }
    }
  }
  </script>
  
  <style scoped>
  .friend-list {
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: #fff;
    border-radius: 0.35rem;
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  }
  
  .friend-list-header {
    padding: 1rem;
    border-bottom: 1px solid #e3e6f0;
  }
  
  .friend-list-body {
    flex: 1;
    overflow-y: auto;
  }
  
  .empty-friends {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .friend-item {
    display: flex;
    align-items: center;
    padding: 0.75rem 1rem;
    cursor: pointer;
    border-bottom: 1px solid #f8f9fc;
    transition: background-color 0.2s;
  }
  
  .friend-item:hover {
    background-color: #f8f9fc;
  }
  
  .friend-item.active {
    background-color: #e9ecef;
  }
  
  .friend-avatar {
    position: relative;
    margin-right: 0.75rem;
  }
  
  .status-indicator {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid white;
  }
  
  .status-indicator.online {
    background-color: #1cc88a;
  }
  
  .status-indicator.away {
    background-color: #f6c23e;
  }
  
  .status-indicator.offline {
    background-color: #e3e6f0;
  }
  
  .friend-info {
    flex-grow: 1;
    min-width: 0;
  }
  
  .friend-name {
    font-weight: 600;
    margin-bottom: 0.25rem;
  }
  
  .friend-last-message {
    font-size: 0.875rem;
    color: #6c757d;
  }
  
  .friend-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    margin-left: 0.5rem;
  }
  
  .friend-time {
    font-size: 0.75rem;
    color: #6c757d;
    margin-bottom: 0.25rem;
  }
  
  .search-results {
    max-height: 300px;
    overflow-y: auto;
  }
  </style>
  