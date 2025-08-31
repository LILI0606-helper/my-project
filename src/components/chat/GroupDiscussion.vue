<template>
    <div class="group-discussion">
      <div class="group-discussion-header">
        <div class="input-group">
          <input type="text" class="form-control" placeholder="搜索群组..." v-model="searchQuery">
          <button class="btn btn-outline-secondary" type="button">
            <i class="bi bi-search"></i>
          </button>
        </div>
        
        <div class="mt-2">
          <div class="btn-group w-100" role="group">
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'">
              全部群组
            </button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'joined' }" @click="activeTab = 'joined'">
              已加入
            </button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'recommended' }" @click="activeTab = 'recommended'">
              推荐群组
            </button>
          </div>
        </div>
      </div>
      
      <div class="group-discussion-body">
        <div v-if="filteredGroups.length === 0" class="empty-groups">
          <div class="text-center py-5">
            <i class="bi bi-people fa-3x text-muted mb-3"></i>
            <h5>暂无群组</h5>
            <p class="text-muted">创建或加入群组开始讨论</p>
            <button class="btn btn-primary" @click="showCreateGroupModal">
              <i class="bi bi-plus-circle"></i> 创建群组
            </button>
          </div>
        </div>
        
        <div v-else>
          <div v-for="group in filteredGroups" :key="group.id" 
               class="group-item" 
               :class="{ active: selectedGroup && selectedGroup.id === group.id }"
               @click="selectGroup(group)">
            <div class="group-avatar">
              <div class="rounded-circle bg-primary d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                <i class="bi bi-people-fill text-white"></i>
              </div>
            </div>
            <div class="group-info flex-grow-1">
              <div class="group-name">{{ group.name }}</div>
              <div class="group-description text-truncate">{{ group.description }}</div>
            </div>
            <div class="group-meta">
              <div class="group-members">{{ group.memberCount }}人</div>
              <div class="group-time">{{ formatTime(group.lastMessageTime) }}</div>
              <span class="badge bg-danger rounded-pill" v-if="group.unreadCount">{{ group.unreadCount }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 创建群组模态框 -->
      <div class="modal fade" id="createGroupModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">创建群组</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="createGroup">
                <div class="mb-3">
                  <label for="group-name" class="form-label">群组名称</label>
                  <input type="text" class="form-control" id="group-name" v-model="newGroup.name" required>
                </div>
                
                <div class="mb-3">
                  <label for="group-description" class="form-label">群组描述</label>
                  <textarea class="form-control" id="group-description" rows="3" v-model="newGroup.description" required></textarea>
                </div>
                
                <div class="mb-3">
                  <label for="group-type" class="form-label">群组类型</label>
                  <select class="form-select" id="group-type" v-model="newGroup.type" required>
                    <option value="public">公开群组</option>
                    <option value="private">私有群组</option>
                  </select>
                  <div class="form-text">公开群组可以被任何人搜索到并加入，私有群组需要邀请才能加入</div>
                </div>
                
                <div class="mb-3">
                  <label class="form-label">群组头像</label>
                  <div class="d-flex align-items-center">
                    <div class="me-3">
                      <div v-if="newGroup.imagePreview" class="rounded-circle overflow-hidden" style="width: 80px; height: 80px;">
                        <img :src="newGroup.imagePreview" class="img-fluid" alt="群组头像">
                      </div>
                      <div v-else class="rounded-circle bg-primary d-flex align-items-center justify-content-center" style="width: 80px; height: 80px;">
                        <i class="bi bi-people-fill text-white fa-2x"></i>
                      </div>
                    </div>
                    <div>
                      <input type="file" class="form-control" @change="handleImageUpload" accept="image/*">
                      <div class="form-text">支持 JPG、PNG 格式，建议尺寸 200x200 像素</div>
                    </div>
                  </div>
                </div>
                
                <div class="mb-3">
                  <label class="form-label">邀请好友</label>
                  <div class="form-check" v-for="friend in friends" :key="friend.id">
                    <input class="form-check-input" type="checkbox" :id="'friend-' + friend.id" :value="friend.id" v-model="newGroup.invitedFriends">
                    <label class="form-check-label" :for="'friend-' + friend.id">
                      <img :src="friend.avatar" class="rounded-circle me-2" alt="头像" width="20">
                      {{ friend.name }}
                    </label>
                  </div>
                </div>
                
                <div class="text-end">
                  <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">取消</button>
                  <button type="submit" class="btn btn-primary">创建</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 群组详情模态框 -->
      <div class="modal fade" id="groupDetailModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">群组详情</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body" v-if="selectedGroupDetail">
              <div class="row">
                <div class="col-md-4 text-center">
                  <div v-if="selectedGroupDetail.image" class="rounded-circle overflow-hidden mx-auto mb-3" style="width: 120px; height: 120px;">
                    <img :src="selectedGroupDetail.image" class="img-fluid" alt="群组头像">
                  </div>
                  <div v-else class="rounded-circle bg-primary d-flex align-items-center justify-content-center mx-auto mb-3" style="width: 120px; height: 120px;">
                    <i class="bi bi-people-fill text-white fa-3x"></i>
                  </div>
                  
                  <h4>{{ selectedGroupDetail.name }}</h4>
                  <p class="text-muted">{{ selectedGroupDetail.memberCount }}人</p>
                  
                  <div class="d-grid gap-2">
                    <button v-if="!selectedGroupDetail.isMember" class="btn btn-primary" @click="joinGroup(selectedGroupDetail)">
                      <i class="bi bi-plus-circle"></i> 加入群组
                    </button>
                    <button v-else class="btn btn-outline-danger" @click="leaveGroup(selectedGroupDetail)">
                      <i class="bi bi-dash-circle"></i> 退出群组
                    </button>
                    
                    <button v-if="selectedGroupDetail.isAdmin" class="btn btn-outline-primary" @click="editGroup(selectedGroupDetail)">
                      <i class="bi bi-pencil"></i> 编辑群组
                    </button>
                  </div>
                </div>
                
                <div class="col-md-8">
                  <ul class="nav nav-tabs" id="groupDetailTab" role="tablist">
                    <li class="nav-item" role="presentation">
                      <button class="nav-link active" id="info-tab" data-bs-toggle="tab" data-bs-target="#info" type="button" role="tab" aria-controls="info" aria-selected="true">群组信息</button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button class="nav-link" id="members-tab" data-bs-toggle="tab" data-bs-target="#members" type="button" role="tab" aria-controls="members" aria-selected="false">群组成员</button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button class="nav-link" id="announcements-tab" data-bs-toggle="tab" data-bs-target="#announcements" type="button" role="tab" aria-controls="announcements" aria-selected="false">群公告</button>
                    </li>
                  </ul>
                  
                  <div class="tab-content pt-3" id="groupDetailTabContent">
                    <div class="tab-pane fade show active" id="info" role="tabpanel" aria-labelledby="info-tab">
                      <h6>群组描述</h6>
                      <p>{{ selectedGroupDetail.description }}</p>
                      
                      <h6 class="mt-3">群组类型</h6>
                      <p>
                        <span class="badge bg-primary" v-if="selectedGroupDetail.type === 'public'">公开群组</span>
                        <span class="badge bg-secondary" v-else>私有群组</span>
                      </p>
                      
                      <h6 class="mt-3">创建时间</h6>
                      <p>{{ formatDate(selectedGroupDetail.createTime) }}</p>
                    </div>
                    
                    <div class="tab-pane fade" id="members" role="tabpanel" aria-labelledby="members-tab">
                      <div class="mb-3">
                        <div class="input-group">
                          <input type="text" class="form-control" placeholder="搜索成员..." v-model="memberSearchQuery">
                          <button class="btn btn-outline-secondary" type="button">
                            <i class="bi bi-search"></i>
                          </button>
                        </div>
                      </div>
                      
                      <div class="list-group">
                        <div class="list-group-item" v-for="member in filteredMembers" :key="member.id">
                          <div class="d-flex align-items-center">
                            <img :src="member.avatar" class="rounded-circle me-2" alt="头像" width="40">
                            <div class="flex-grow-1">
                              <div class="fw-bold">{{ member.name }}
                                <span class="badge bg-primary ms-1" v-if="member.role === 'admin'">管理员</span>
                                <span class="badge bg-success ms-1" v-if="member.role === 'owner'">群主</span>
                              </div>
                              <div class="text-muted small">{{ member.joinTime ? '加入时间：' + formatDate(member.joinTime) : '' }}</div>
                            </div>
                            <div v-if="selectedGroupDetail.isAdmin && member.role !== 'owner'">
                              <button class="btn btn-sm btn-outline-danger me-1" @click="removeMember(member)" v-if="member.role === 'admin'">
                                <i class="bi bi-dash-circle"></i> 移除管理员
                              </button>
                              <button class="btn btn-sm btn-outline-primary me-1" @click="makeAdmin(member)" v-else>
                                <i class="bi bi-plus-circle"></i> 设为管理员
                              </button>
                              <button class="btn btn-sm btn-outline-danger" @click="kickMember(member)">
                                <i class="bi bi-person-x"></i> 踢出群组
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div class="tab-pane fade" id="announcements" role="tabpanel" aria-labelledby="announcements-tab">
                      <div v-if="selectedGroupDetail.isAdmin" class="mb-3">
                        <button class="btn btn-primary" @click="showAddAnnouncementModal">
                          <i class="bi bi-plus-circle"></i> 添加公告
                        </button>
                      </div>
                      
                      <div v-if="selectedGroupDetail.announcements && selectedGroupDetail.announcements.length > 0">
                        <div class="list-group">
                          <div class="list-group-item" v-for="announcement in selectedGroupDetail.announcements" :key="announcement.id">
                            <div class="d-flex justify-content-between">
                              <h6>{{ announcement.title }}</h6>
                              <small>{{ formatDate(announcement.createTime) }}</small>
                            </div>
                            <p class="mb-1">{{ announcement.content }}</p>
                            <div class="d-flex justify-content-between">
                              <small>发布人：{{ announcement.authorName }}</small>
                              <div v-if="selectedGroupDetail.isAdmin">
                                <button class="btn btn-sm btn-outline-primary me-1" @click="editAnnouncement(announcement)">
                                  <i class="bi bi-pencil"></i>
                                </button>
                                <button class="btn btn-sm btn-outline-danger" @click="deleteAnnouncement(announcement)">
                                  <i class="bi bi-trash"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div v-else class="text-center py-3">
                        <p class="text-muted">暂无群公告</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 添加公告模态框 -->
      <div class="modal fade" id="addAnnouncementModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{{ editingAnnouncement ? '编辑公告' : '添加公告' }}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="saveAnnouncement">
                <div class="mb-3">
                  <label for="announcement-title" class="form-label">标题</label>
                  <input type="text" class="form-control" id="announcement-title" v-model="announcementForm.title" required>
                </div>
                
                <div class="mb-3">
                  <label for="announcement-content" class="form-label">内容</label>
                  <textarea class="form-control" id="announcement-content" rows="3" v-model="announcementForm.content" required></textarea>
                </div>
                
                <div class="text-end">
                  <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">取消</button>
                  <button type="submit" class="btn btn-primary">保存</button>
                </div>
              </form>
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
    name: 'GroupDiscussion',
    data() {
      return {
        groups: [
          {
            id: 1,
            name: '高数学习小组',
            description: '一起学习高等数学，互相帮助，共同进步',
            type: 'public',
            memberCount: 42,
            lastMessageTime: new Date(),
            unreadCount: 3,
            isMember: true,
            isAdmin: false
          },
          {
            id: 2,
            name: '编程交流群',
            description: '分享编程经验，讨论技术问题',
            type: 'public',
            memberCount: 128,
            lastMessageTime: new Date(Date.now() - 3600000), // 1小时前
            unreadCount: 0,
            isMember: true,
            isAdmin: true
          },
          {
            id: 3,
            name: '考研资料分享',
            description: '分享考研资料，交流备考经验',
            type: 'private',
            memberCount: 56,
            lastMessageTime: new Date(Date.now() - 86400000), // 1天前
            unreadCount: 1,
            isMember: false,
            isAdmin: false
          },
          {
            id: 4,
            name: '英语学习角',
            description: '英语学习方法分享，口语练习',
            type: 'public',
            memberCount: 87,
            lastMessageTime: new Date(Date.now() - 172800000), // 2天前
            unreadCount: 0,
            isMember: true,
            isAdmin: false
          }
        ],
        searchQuery: '',
        activeTab: 'all',
        selectedGroup: null,
        selectedGroupDetail: null,
        newGroup: {
          name: '',
          description: '',
          type: 'public',
          image: null,
          imagePreview: null,
          invitedFriends: []
        },
        memberSearchQuery: '',
        announcementForm: {
          title: '',
          content: ''
        },
        editingAnnouncement: null,
        friends: [
          {
            id: 1,
            name: '张三',
            avatar: 'https://picsum.photos/seed/user1/40/40.jpg'
          },
          {
            id: 2,
            name: '李四',
            avatar: 'https://picsum.photos/seed/user2/40/40.jpg'
          },
          {
            id: 3,
            name: '王五',
            avatar: 'https://picsum.photos/seed/user3/40/40.jpg'
          },
          {
            id: 4,
            name: '赵六',
            avatar: 'https://picsum.photos/seed/user4/40/40.jpg'
          }
        ],
        createGroupModal: null,
        groupDetailModal: null,
        addAnnouncementModal: null
      }
    },
    computed: {
      filteredGroups() {
        let result = this.groups
        
        // 根据标签筛选
        if (this.activeTab === 'joined') {
          result = result.filter(group => group.isMember)
        } else if (this.activeTab === 'recommended') {
          // 这里应该显示推荐的群组，但为了简化，我们显示未加入的群组
          result = result.filter(group => !group.isMember)
        }
        
        // 根据搜索词筛选
        if (this.searchQuery) {
          const query = this.searchQuery.toLowerCase()
          result = result.filter(group => 
            group.name.toLowerCase().includes(query) || 
            group.description.toLowerCase().includes(query)
          )
        }
        
        // 按最后消息时间排序
        return result.sort((a, b) => {
          return new Date(b.lastMessageTime) - new Date(a.lastMessageTime)
        })
      },
      filteredMembers() {
        if (!this.selectedGroupDetail || !this.selectedGroupDetail.members) {
          return []
        }
        
        if (!this.memberSearchQuery) {
          return this.selectedGroupDetail.members
        }
        
        const query = this.memberSearchQuery.toLowerCase()
        return this.selectedGroupDetail.members.filter(member => 
          member.name.toLowerCase().includes(query)
        )
      }
    },
    methods: {
      ...mapActions('chat', ['createGroup', 'joinGroup', 'leaveGroup', 'makeAdmin', 'removeMember', 'kickMember', 'addAnnouncement', 'updateAnnouncement', 'deleteAnnouncement']),
      selectGroup(group) {
        this.selectedGroup = group
        this.$emit('select-group', group)
        
        // 清除未读消息
        group.unreadCount = 0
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
      formatDate(date) {
        if (!date) return ''
      
      const d = new Date(date)
      return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    },
    showCreateGroupModal() {
      this.newGroup = {
        name: '',
        description: '',
        type: 'public',
        image: null,
        imagePreview: null,
        invitedFriends: []
      }
      this.createGroupModal.show()
    },
    handleImageUpload(event) {
      const file = event.target.files[0]
      if (!file) return
      
      // 检查文件类型
      if (!file.type.startsWith('image/')) {
        this.$store.dispatch('setError', { message: '请选择图片文件', type: 'warning' })
        return
      }
      
      // 检查文件大小
      if (file.size > 2 * 1024 * 1024) {
        this.$store.dispatch('setError', { message: '图片大小不能超过2MB', type: 'warning' })
        return
      }
      
      this.newGroup.image = file
      this.newGroup.imagePreview = URL.createObjectURL(file)
    },
    async createGroup() {
      if (!this.newGroup.name || !this.newGroup.description) {
        this.$store.dispatch('setError', { message: '请填写群组名称和描述', type: 'warning' })
        return
      }
      
      try {
        // 准备群组数据
        const groupData = {
          name: this.newGroup.name,
          description: this.newGroup.description,
          type: this.newGroup.type,
          image: this.newGroup.image,
          invitedFriends: this.newGroup.invitedFriends
        }
        
        // 创建群组
        const createdGroup = await this.createGroup(groupData)
        
        // 添加到群组列表
        this.groups.unshift({
          id: createdGroup.id,
          name: createdGroup.name,
          description: createdGroup.description,
          type: createdGroup.type,
          memberCount: 1,
          lastMessageTime: new Date(),
          unreadCount: 0,
          isMember: true,
          isAdmin: true
        })
        
        // 关闭模态框
        this.createGroupModal.hide()
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '群组创建成功', type: 'success' })
      } catch (error) {
        console.error('创建群组失败:', error)
        this.$store.dispatch('setError', { message: '创建群组失败', type: 'danger' })
      }
    },
    showGroupDetail(group) {
      // 模拟获取群组详情
      this.selectedGroupDetail = {
        ...group,
        createTime: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30天前
        members: [
          {
            id: 1,
            name: '张三',
            avatar: 'https://picsum.photos/seed/user1/40/40.jpg',
            role: 'owner',
            joinTime: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
          },
          {
            id: 2,
            name: '李四',
            avatar: 'https://picsum.photos/seed/user2/40/40.jpg',
            role: 'admin',
            joinTime: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000)
          },
          {
            id: 3,
            name: '王五',
            avatar: 'https://picsum.photos/seed/user3/40/40.jpg',
            role: 'member',
            joinTime: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000)
          },
          {
            id: 4,
            name: '赵六',
            avatar: 'https://picsum.photos/seed/user4/40/40.jpg',
            role: 'member',
            joinTime: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
          }
        ],
        announcements: [
          {
            id: 1,
            title: '欢迎加入群组',
            content: '欢迎大家加入我们的群组，请遵守群规，共同维护良好的学习环境。',
            authorName: '张三',
            createTime: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
          },
          {
            id: 2,
            title: '群组活动通知',
            content: '本周六晚上8点将举行线上学习分享会，欢迎大家参加。',
            authorName: '李四',
            createTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
          }
        ]
      }
      
      this.groupDetailModal.show()
    },
    async joinGroup(group) {
      try {
        await this.joinGroup(group.id)
        
        // 更新群组状态
        group.isMember = true
        group.memberCount++
        
        // 更新详情中的状态
        if (this.selectedGroupDetail && this.selectedGroupDetail.id === group.id) {
          this.selectedGroupDetail.isMember = true
          this.selectedGroupDetail.memberCount++
        }
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '已加入群组', type: 'success' })
      } catch (error) {
        console.error('加入群组失败:', error)
        this.$store.dispatch('setError', { message: '加入群组失败', type: 'danger' })
      }
    },
    async leaveGroup(group) {
      if (!confirm('确定要退出该群组吗？')) {
        return
      }
      
      try {
        await this.leaveGroup(group.id)
        
        // 更新群组状态
        group.isMember = false
        group.memberCount--
        
        // 更新详情中的状态
        if (this.selectedGroupDetail && this.selectedGroupDetail.id === group.id) {
          this.selectedGroupDetail.isMember = false
          this.selectedGroupDetail.memberCount--
        }
        
        // 关闭详情模态框
        this.groupDetailModal.hide()
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '已退出群组', type: 'success' })
      } catch (error) {
        console.error('退出群组失败:', error)
        this.$store.dispatch('setError', { message: '退出群组失败', type: 'danger' })
      }
    },
    editGroup(group) {
      // 编辑群组
      this.$store.dispatch('setError', { message: '编辑群组功能正在开发中', type: 'info' })
    },
    async makeAdmin(member) {
      if (!confirm(`确定要将 ${member.name} 设为管理员吗？`)) {
        return
      }
      
      try {
        await this.makeAdmin({
          groupId: this.selectedGroupDetail.id,
          userId: member.id
        })
        
        // 更新成员角色
        member.role = 'admin'
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '已设置管理员', type: 'success' })
      } catch (error) {
        console.error('设置管理员失败:', error)
        this.$store.dispatch('setError', { message: '设置管理员失败', type: 'danger' })
      }
    },
    async removeAdmin(member) {
      if (!confirm(`确定要移除 ${member.name} 的管理员权限吗？`)) {
        return
      }
      
      try {
        await this.removeAdmin({
          groupId: this.selectedGroupDetail.id,
          userId: member.id
        })
        
        // 更新成员角色
        member.role = 'member'
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '已移除管理员权限', type: 'success' })
      } catch (error) {
        console.error('移除管理员失败:', error)
        this.$store.dispatch('setError', { message: '移除管理员失败', type: 'danger' })
      }
    },
    async kickMember(member) {
      if (!confirm(`确定要将 ${member.name} 踢出群组吗？`)) {
        return
      }
      
      try {
        await this.kickMember({
          groupId: this.selectedGroupDetail.id,
          userId: member.id
        })
        
        // 从成员列表中移除
        const index = this.selectedGroupDetail.members.findIndex(m => m.id === member.id)
        if (index !== -1) {
          this.selectedGroupDetail.members.splice(index, 1)
          this.selectedGroupDetail.memberCount--
        }
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '已踢出群组', type: 'success' })
      } catch (error) {
        console.error('踢出成员失败:', error)
        this.$store.dispatch('setError', { message: '踢出成员失败', type: 'danger' })
      }
    },
    showAddAnnouncementModal() {
      this.announcementForm = {
        title: '',
        content: ''
      }
      this.editingAnnouncement = null
      this.addAnnouncementModal.show()
    },
    editAnnouncement(announcement) {
      this.announcementForm = {
        title: announcement.title,
        content: announcement.content
      }
      this.editingAnnouncement = announcement
      this.addAnnouncementModal.show()
    },
    async saveAnnouncement() {
      if (!this.announcementForm.title || !this.announcementForm.content) {
        this.$store.dispatch('setError', { message: '请填写标题和内容', type: 'warning' })
        return
      }
      
      try {
        if (this.editingAnnouncement) {
          // 更新公告
          await this.updateAnnouncement({
            groupId: this.selectedGroupDetail.id,
            announcementId: this.editingAnnouncement.id,
            title: this.announcementForm.title,
            content: this.announcementForm.content
          })
          
          // 更新公告列表
          this.editingAnnouncement.title = this.announcementForm.title
          this.editingAnnouncement.content = this.announcementForm.content
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '公告已更新', type: 'success' })
        } else {
          // 添加公告
          const newAnnouncement = await this.addAnnouncement({
            groupId: this.selectedGroupDetail.id,
            title: this.announcementForm.title,
            content: this.announcementForm.content
          })
          
          // 添加到公告列表
          this.selectedGroupDetail.announcements.unshift({
            id: newAnnouncement.id,
            title: newAnnouncement.title,
            content: newAnnouncement.content,
            authorName: '我',
            createTime: new Date()
          })
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '公告已添加', type: 'success' })
        }
        
        // 关闭模态框
        this.addAnnouncementModal.hide()
      } catch (error) {
        console.error('保存公告失败:', error)
        this.$store.dispatch('setError', { message: '保存公告失败', type: 'danger' })
      }
    },
    async deleteAnnouncement(announcement) {
      if (!confirm('确定要删除这条公告吗？')) {
        return
      }
      
      try {
        await this.deleteAnnouncement({
          groupId: this.selectedGroupDetail.id,
          announcementId: announcement.id
        })
        
        // 从公告列表中移除
        const index = this.selectedGroupDetail.announcements.findIndex(a => a.id === announcement.id)
        if (index !== -1) {
          this.selectedGroupDetail.announcements.splice(index, 1)
        }
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '公告已删除', type: 'success' })
      } catch (error) {
        console.error('删除公告失败:', error)
        this.$store.dispatch('setError', { message: '删除公告失败', type: 'danger' })
      }
    }
  },
  mounted() {
    // 初始化模态框
    this.createGroupModal = new Modal(document.getElementById('createGroupModal'))
    this.groupDetailModal = new Modal(document.getElementById('groupDetailModal'))
    this.addAnnouncementModal = new Modal(document.getElementById('addAnnouncementModal'))
  },
  watch: {
    selectedGroup(newVal) {
      if (newVal) {
        this.showGroupDetail(newVal)
      }
    }
  }
}
</script>

<style scoped>
.group-discussion {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #fff;
  border-radius: 0.35rem;
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
}

.group-discussion-header {
  padding: 1rem;
  border-bottom: 1px solid #e3e6f0;
}

.group-discussion-body {
  flex: 1;
  overflow-y: auto;
}

.empty-groups {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.group-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  cursor: pointer;
  border-bottom: 1px solid #f8f9fc;
  transition: background-color 0.2s;
}

.group-item:hover {
  background-color: #f8f9fc;
}

.group-item.active {
  background-color: #e9ecef;
}

.group-avatar {
  margin-right: 0.75rem;
}

.group-info {
  flex-grow: 1;
  min-width: 0;
}

.group-name {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.group-description {
  font-size: 0.875rem;
  color: #6c757d;
}

.group-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin-left: 0.5rem;
}

.group-members {
  font-size: 0.75rem;
  color: #6c757d;
  margin-bottom: 0.25rem;
}

.group-time {
  font-size: 0.75rem;
  color: #6c757d;
}
</style>
