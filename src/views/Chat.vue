
### 13. src/views/Chat.vue

```html
<template>
  <div class="chat">
    <h1 class="h2 mb-4">聊天交流</h1>
    
    <div class="row">
      <div class="col-md-4">
        <div class="card mb-4">
          <div class="card-header">
            <h5 class="mb-0">好友列表</h5>
          </div>
          <div class="card-body p-0">
            <div class="list-group list-group-flush">
              <a href="#" class="list-group-item list-group-item-action" v-for="friend in friends" :key="friend.id" @click="selectFriend(friend)">
                <div class="d-flex align-items-center">
                  <img :src="friend.avatar" class="rounded-circle me-2" alt="头像" width="40">
                  <div class="flex-grow-1">
                    <div class="d-flex justify-content-between">
                      <h6 class="mb-0">{{ friend.name }}</h6>
                      <small class="text-muted">{{ friend.lastMessageTime }}</small>
                    </div>
                    <p class="mb-0 text-truncate small text-muted">{{ friend.lastMessage }}</p>
                  </div>
                  <span class="badge bg-danger rounded-pill" v-if="friend.unread">{{ friend.unread }}</span>
                </div>
              </a>
            </div>
          </div>
        </div>
        
        <div class="card">
          <div class="card-header">
            <h5 class="mb-0">群组讨论</h5>
          </div>
          <div class="card-body p-0">
            <div class="list-group list-group-flush">
              <a href="#" class="list-group-item list-group-item-action" v-for="group in groups" :key="group.id" @click="selectGroup(group)">
                <div class="d-flex align-items-center">
                  <div class="rounded-circle bg-primary d-flex align-items-center justify-content-center me-2" style="width: 40px; height: 40px;">
                    <i class="bi bi-people-fill text-white"></i>
                  </div>
                  <div class="flex-grow-1">
                    <div class="d-flex justify-content-between">
                      <h6 class="mb-0">{{ group.name }}</h6>
                      <small class="text-muted">{{ group.lastMessageTime }}</small>
                    </div>
                    <p class="mb-0 text-truncate small text-muted">{{ group.lastMessage }}</p>
                  </div>
                  <span class="badge bg-danger rounded-pill" v-if="group.unread">{{ group.unread }}</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div class="col-md-8">
        <div class="card h-100">
          <div class="card-header d-flex justify-content-between align-items-center" v-if="currentChat">
            <div class="d-flex align-items-center">
              <img v-if="currentChat.type === 'friend'" :src="currentChat.avatar" class="rounded-circle me-2" alt="头像" width="40">
              <div v-else class="rounded-circle bg-primary d-flex align-items-center justify-content-center me-2" style="width: 40px; height: 40px;">
                <i class="bi bi-people-fill text-white"></i>
              </div>
              <h5 class="mb-0">{{ currentChat.name }}</h5>
            </div>
            <div>
              <button class="btn btn-sm btn-outline-secondary me-2">
                <i class="bi bi-telephone"></i>
              </button>
              <button class="btn btn-sm btn-outline-secondary me-2">
                <i class="bi bi-camera-video"></i>
              </button>
              <button class="btn btn-sm btn-outline-secondary">
                <i class="bi bi-three-dots-vertical"></i>
              </button>
            </div>
          </div>
          <div class="card-body p-0" v-if="currentChat">
            <div class="chat-messages p-3" style="height: 400px; overflow-y: auto;">
              <div v-for="(message, index) in messages" :key="index" :class="['message', message.sender === 'me' ? 'sent' : 'received']">
                <div class="message-content">
                  <p>{{ message.text }}</p>
                  <small class="text-muted">{{ message.time }}</small>
                </div>
              </div>
            </div>
            <div class="card-footer">
              <div class="input-group">
                <input type="text" class="form-control" placeholder="输入消息..." v-model="newMessage" @keyup.enter="sendMessage">
                <button class="btn btn-primary" type="button" @click="sendMessage">
                  <i class="bi bi-send"></i>
                </button>
              </div>
              <div class="mt-2">
                <button class="btn btn-sm btn-outline-secondary me-2">
                  <i class="bi bi-paperclip"></i> 附件
                </button>
                <button class="btn btn-sm btn-outline-secondary me-2">
                  <i class="bi bi-image"></i> 图片
                </button>
                <button class="btn btn-sm btn-outline-secondary">
                  <i class="bi bi-emoji-smile"></i> 表情
                </button>
              </div>
            </div>
          </div>
          <div class="card-body d-flex align-items-center justify-content-center" v-else style="height: 500px;">
            <div class="text-center">
              <i class="bi bi-chat-dots fa-5x text-muted mb-3"></i>
              <h4>选择一个好友或群组开始聊天</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'Chat',
  data() {
    return {
      currentChat: null,
      newMessage: '',
      friends: [
        {
          id: 1,
          name: '张三',
          avatar: 'https://picsum.photos/seed/user1/40/40.jpg',
          lastMessage: '好的，明天见！',
          lastMessageTime: '10:30',
          unread: 2
        },
        {
          id: 2,
          name: '李四',
          avatar: 'https://picsum.photos/seed/user2/40/40.jpg',
          lastMessage: '这个题目我懂，我来帮你解答',
          lastMessageTime: '昨天',
          unread: 0
        },
        {
          id: 3,
          name: '王五',
          avatar: 'https://picsum.photos/seed/user3/40/40.jpg',
          lastMessage: '学习资料已经发给你了',
          lastMessageTime: '周三',
          unread: 1
        }
      ],
      groups: [
        {
          id: 1,
          name: '高数学习小组',
          lastMessage: '明天的学习会议改到下午3点',
          lastMessageTime: '11:45',
          unread: 5
        },
        {
          id: 2,
          name: '编程交流群',
          lastMessage: '有人会做这个算法题吗？',
          lastMessageTime: '昨天',
          unread: 0
        }
      ],
      messages: []
    }
  },
  computed: {
    ...mapGetters('auth', ['user'])
  },
  methods: {
    ...mapActions('chat', ['fetchFriends', 'fetchGroups', 'fetchMessages', 'sendMessage']),
    selectFriend(friend) {
      this.currentChat = {
        type: 'friend',
        id: friend.id,
        name: friend.name,
        avatar: friend.avatar
      }
      this.loadMessages()
      
      // 清除未读标记
      friend.unread = 0
    },
    selectGroup(group) {
      this.currentChat = {
        type: 'group',
        id: group.id,
        name: group.name
      }
      this.loadMessages()
      
      // 清除未读标记
      group.unread = 0
    },
    loadMessages() {
      // 模拟加载消息
      if (this.currentChat.type === 'friend') {
        this.messages = [
          { sender: 'other', text: '你好，最近学习怎么样？', time: '10:25' },
          { sender: 'me', text: '还不错，正在复习高数', time: '10:26' },
          { sender: 'other', text: '明天有空一起学习吗？', time: '10:28' },
          { sender: 'me', text: '好的，明天见！', time: '10:30' }
        ]
      } else {
        this.messages = [
          { sender: 'other', text: '大家好，明天有学习会议', time: '11:30' },
          { sender: 'other', text: '请问几点开始？', time: '11:35' },
          { sender: 'me', text: '原定下午2点，但我有事可能迟到', time: '11:40' },
          { sender: 'other', text: '明天的学习会议改到下午3点', time: '11:45' }
        ]
      }
    },
    sendMessage() {
      if (!this.newMessage.trim()) return
      
      this.messages.push({
        sender: 'me',
        text: this.newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      })
      
      this.newMessage = ''
      
      // 滚动到底部
      this.$nextTick(() => {
        const container = document.querySelector('.chat-messages')
        container.scrollTop = container.scrollHeight
      })
    }
  },
  mounted() {
    this.fetchFriends()
    this.fetchGroups()
  }
}
</script>

<style scoped>
.chat .card {
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
}

.chat-messages {
  background-color: #f8f9fc;
}

.message {
  display: flex;
  margin-bottom: 15px;
}

.message.sent {
  justify-content: flex-end;
}

.message.received {
  justify-content: flex-start;
}

.message-content {
  max-width: 70%;
  padding: 10px 15px;
  border-radius: 18px;
  position: relative;
}

.message.sent .message-content {
  background-color: #007bff;
  color: white;
  border-bottom-right-radius: 5px;
}

.message.received .message-content {
  background-color: #e9ecef;
  color: #333;
  border-bottom-left-radius: 5px;
}

.message-content p {
  margin: 0 0 5px 0;
}

.message-content small {
  font-size: 0.7rem;
  opacity: 0.8;
}

.list-group-item {
  border-left: none;
  border-right: none;
}

.list-group-item:first-child {
  border-top: none;
}

.list-group-item:last-child {
  border-bottom: none;
}

.list-group-item:hover {
  background-color: #f8f9fc;
}
</style>
