<template>
    <div class="user-profile">
      <div class="row">
        <div class="col-md-4">
          <div class="card mb-4">
            <div class="card-body text-center">
              <div class="position-relative d-inline-block">
                <img :src="user.avatar || defaultAvatar" class="rounded-circle mb-3" alt="用户头像" width="150">
                <button class="btn btn-sm btn-primary position-absolute bottom-0 end-0" @click="showUploadAvatarModal">
                  <i class="bi bi-camera"></i>
                </button>
              </div>
              <h4>{{ user.username }}</h4>
              <p class="text-muted">{{ user.email }}</p>
              <p class="text-muted">{{ user.role === 'admin' ? '管理员' : '普通用户' }}</p>
              <button class="btn btn-outline-primary btn-sm" @click="showEditProfileModal">
                <i class="bi bi-pencil"></i> 编辑资料
              </button>
            </div>
          </div>
          
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">个人信息</h5>
            </div>
            <div class="card-body">
              <table class="table table-sm">
                <tr>
                  <td>用户名</td>
                  <td>{{ user.username }}</td>
                </tr>
                <tr>
                  <td>邮箱</td>
                  <td>{{ user.email }}</td>
                </tr>
                <tr>
                  <td>手机号</td>
                  <td>{{ user.phone || '未设置' }}</td>
                </tr>
                <tr>
                  <td>注册时间</td>
                  <td>{{ formatDate(user.registerDate) }}</td>
                </tr>
                <tr>
                  <td>最后登录</td>
                  <td>{{ formatDate(user.lastLogin) }}</td>
                </tr>
              </table>
            </div>
          </div>
        </div>
        
        <div class="col-md-8">
          <ul class="nav nav-tabs" id="profileTab" role="tablist">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" id="overview-tab" data-bs-toggle="tab" data-bs-target="#overview" type="button" role="tab" aria-controls="overview" aria-selected="true">个人概览</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="courses-tab" data-bs-toggle="tab" data-bs-target="#courses" type="button" role="tab" aria-controls="courses" aria-selected="false">我的课程</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="achievements-tab" data-bs-toggle="tab" data-bs-target="#achievements" type="button" role="tab" aria-controls="achievements" aria-selected="false">成就系统</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="favorites-tab" data-bs-toggle="tab" data-bs-target="#favorites" type="button" role="tab" aria-controls="favorites" aria-selected="false">收藏内容</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="notes-tab" data-bs-toggle="tab" data-bs-target="#notes" type="button" role="tab" aria-controls="notes" aria-selected="false">学习笔记</button>
            </li>
          </ul>
          
          <div class="tab-content pt-3" id="profileTabContent">
            <div class="tab-pane fade show active" id="overview" role="tabpanel" aria-labelledby="overview-tab">
              <div class="row">
                <div class="col-md-6">
                  <div class="card mb-4">
                    <div class="card-header">
                      <h5 class="mb-0">学习统计</h5>
                    </div>
                    <div class="card-body">
                      <div class="row text-center">
                        <div class="col-6 mb-3">
                          <div class="stat-value">{{ stats.totalHours }}</div>
                          <div class="stat-label">学习时长(小时)</div>
                        </div>
                        <div class="col-6 mb-3">
                          <div class="stat-value">{{ stats.completedCourses }}</div>
                          <div class="stat-label">完成课程</div>
                        </div>
                        <div class="col-6 mb-3">
                          <div class="stat-value">{{ stats.points }}</div>
                          <div class="stat-label">学习积分</div>
                        </div>
                        <div class="col-6 mb-3">
                          <div class="stat-value">{{ stats.streak }}</div>
                          <div class="stat-label">连续学习(天)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="col-md-6">
                  <div class="card mb-4">
                    <div class="card-header">
                      <h5 class="mb-0">最近活动</h5>
                    </div>
                    <div class="card-body">
                      <div class="activity-list">
                        <div class="activity-item" v-for="activity in recentActivities" :key="activity.id">
                          <div class="activity-icon">
                            <i :class="getActivityIcon(activity.type)"></i>
                          </div>
                          <div class="activity-content">
                            <div class="activity-title">{{ activity.title }}</div>
                            <div class="activity-time">{{ formatTime(activity.time) }}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="card mb-4">
                <div class="card-header">
                  <h5 class="mb-0">学习进度</h5>
                </div>
                <div class="card-body">
                  <div class="progress-overview">
                    <div class="progress-item" v-for="course in courseProgress" :key="course.id">
                      <div class="progress-info">
                        <div class="progress-title">{{ course.title }}</div>
                        <div class="progress-stats">
                          <span>{{ course.progress }}%</span>
                          <span>{{ course.completedLessons }}/{{ course.totalLessons }}课时</span>
                        </div>
                      </div>
                      <div class="progress-bar">
                        <div class="progress">
                          <div class="progress-bar" role="progressbar" :style="{ width: course.progress + '%' }" :aria-valuenow="course.progress" aria-valuemin="0" aria-valuemax="100"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="tab-pane fade" id="courses" role="tabpanel" aria-labelledby="courses-tab">
              <CourseList :courses="enrolledCourses" show-progress @course-click="handleCourseClick" />
            </div>
            
            <div class="tab-pane fade" id="achievements" role="tabpanel" aria-labelledby="achievements-tab">
              <AchievementSystem :achievements="achievements" />
            </div>
            
            <div class="tab-pane fade" id="favorites" role="tabpanel" aria-labelledby="favorites-tab">
              <FavoritesNotes :items="favorites" type="favorites" @item-click="handleFavoriteClick" />
            </div>
            
            <div class="tab-pane fade" id="notes" role="tabpanel" aria-labelledby="notes-tab">
              <FavoritesNotes :items="notes" type="notes" @item-click="handleNoteClick" />
            </div>
          </div>
        </div>
      </div>
      
      <!-- 编辑资料模态框 -->
      <div class="modal fade" id="editProfileModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">编辑资料</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="updateProfile">
                <div class="mb-3">
                  <label for="username" class="form-label">用户名</label>
                  <input type="text" class="form-control" id="username" v-model="editForm.username" required>
                </div>
                
                <div class="mb-3">
                  <label for="email" class="form-label">邮箱</label>
                  <input type="email" class="form-control" id="email" v-model="editForm.email" required>
                </div>
                
                <div class="mb-3">
                  <label for="phone" class="form-label">手机号</label>
                  <input type="tel" class="form-control" id="phone" v-model="editForm.phone">
                </div>
                
                <div class="mb-3">
                  <label for="bio" class="form-label">个人简介</label>
                  <textarea class="form-control" id="bio" rows="3" v-model="editForm.bio"></textarea>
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
      
      <!-- 上传头像模态框 -->
      <div class="modal fade" id="uploadAvatarModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">上传头像</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="text-center mb-3">
                <div class="avatar-preview">
                  <img :src="avatarPreview || user.avatar || defaultAvatar" class="rounded-circle" alt="头像预览" width="150">
                </div>
              </div>
              
              <div class="mb-3">
                <input type="file" class="form-control" @change="handleAvatarUpload" accept="image/*">
                <div class="form-text">支持 JPG、PNG 格式，建议尺寸 200x200 像素</div>
              </div>
              
              <div class="text-end">
                <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">取消</button>
                <button type="button" class="btn btn-primary" @click="uploadAvatar">上传</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex'
  import CourseList from '@/components/courses/CourseList.vue'
  import AchievementSystem from './AchievementSystem.vue'
  import FavoritesNotes from './FavoritesNotes.vue'
  import { Modal } from 'bootstrap'
  
  export default {
    name: 'UserProfile',
    components: {
      CourseList,
      AchievementSystem,
      FavoritesNotes
    },
    data() {
      return {
        defaultAvatar: 'https://picsum.photos/seed/avatar/150/150.jpg',
        stats: {
          totalHours: 42,
          completedCourses: 5,
          points: 1280,
          streak: 7
        },
        recentActivities: [
          {
            id: 1,
            type: 'course',
            title: '完成了《高等数学》第3章',
            time: new Date(Date.now() - 3600000) // 1小时前
          },
          {
            id: 2,
            type: 'note',
            title: '添加了学习笔记《微积分基础概念》',
            time: new Date(Date.now() - 86400000) // 1天前
          },
          {
            id: 3,
            type: 'achievement',
            title: '获得了成就《学习达人》',
            time: new Date(Date.now() - 172800000) // 2天前
          },
          {
            id: 4,
            type: 'course',
            title: '开始学习《线性代数》',
            time: new Date(Date.now() - 259200000) // 3天前
          }
        ],
        courseProgress: [
          {
            id: 1,
            title: '高等数学',
            progress: 65,
            completedLessons: 13,
            totalLessons: 20
          },
          {
            id: 2,
            title: '线性代数',
            progress: 40,
            completedLessons: 8,
            totalLessons: 20
          },
          {
            id: 3,
            title: '概率论与数理统计',
            progress: 85,
            completedLessons: 17,
            totalLessons: 20
          }
        ],
        enrolledCourses: [
          {
            id: 1,
            title: '高等数学',
            description: '微积分基础课程，涵盖极限、导数、积分等核心概念',
            type: 'public',
            progress: 65,
            image: 'https://picsum.photos/seed/math/400/200.jpg'
          },
          {
            id: 2,
            title: '线性代数',
            description: '矩阵运算、向量空间、线性变换等线性代数核心内容',
            type: 'public',
            progress: 40,
            image: 'https://picsum.photos/seed/algebra/400/200.jpg'
          },
          {
            id: 3,
            title: '概率论与数理统计',
            description: '概率分布、随机变量、假设检验等统计学基础',
            type: 'public',
            progress: 85,
            image: 'https://picsum.photos/seed/probability/400/200.jpg'
          }
        ],
        achievements: [
          {
            id: 1,
            title: '初学者',
            description: '完成第一门课程',
            icon: 'bi bi-award',
            color: '#4e73df',
            unlocked: true
          },
          {
            id: 2,
            title: '勤奋学习',
            description: '连续学习7天',
            icon: 'bi bi-calendar-check',
            color: '#1cc88a',
            unlocked: true
          },
          {
            id: 3,
            title: '知识达人',
            description: '完成10门课程',
            icon: 'bi bi-trophy',
            color: '#f6c23e',
            unlocked: false
          },
          {
            id: 4,
            title: '学习专家',
            description: '累计学习100小时',
            icon: 'bi bi-star',
            color: '#e74a3b',
            unlocked: false
          },
          {
            id: 5,
            title: '社交达人',
            description: '添加10个好友',
            icon: 'bi bi-people-fill',
            color: '#36b9cc',
            unlocked: false
          },
          {
            id: 6,
            title: '笔记大师',
            description: '创建50篇学习笔记',
            icon: 'bi bi-journal-text',
            color: '#858796',
            unlocked: false
          }
        ],
        favorites: [
          {
            id: 1,
            title: '微积分基础概念',
            description: '极限、导数、积分等核心概念的详细解释',
            type: 'course',
            date: new Date(Date.now() - 86400000) // 1天前
          },
          {
            id: 2,
            title: '线性代数矩阵运算',
            description: '矩阵加减乘除、转置、逆矩阵等运算方法',
            type: 'course',
            date: new Date(Date.now() - 172800000) // 2天前
          },
          {
            id: 3,
            title: '概率分布公式汇总',
            description: '常见概率分布的概率密度函数和期望方差',
            type: 'note',
            date: new Date(Date.now() - 259200000) // 3天前
          }
        ],
        notes: [
          {
            id: 1,
            title: '微积分学习笔记',
            content: '导数是函数在某一点的变化率，表示函数图像在该点的切线斜率。导数的基本计算方法有：定义法、公式法、复合函数求导法则等。',
            type: 'note',
            date: new Date(Date.now() - 3600000), // 1小时前
            course: '高等数学'
          },
          {
            id: 2,
            title: '矩阵运算要点',
            content: '矩阵乘法不满足交换律，但满足结合律和分配律。矩阵乘法的计算方法是：行乘以列，结果矩阵的行数等于第一个矩阵的行数，列数等于第二个矩阵的列数。',
            type: 'note',
            date: new Date(Date.now() - 86400000), // 1天前
            course: '线性代数'
          },
          {
            id: 3,
            title: '概率论重点公式',
            content: '贝叶斯公式：P(A|B) = P(B|A)P(A)/P(B)。全概率公式：P(B) = ΣP(B|Ai)P(Ai)，其中Ai构成样本空间的一个划分。',
            type: 'note',
            date: new Date(Date.now() - 172800000), // 2天前
            course: '概率论与数理统计'
          }
        ],
        editForm: {
          username: '',
          email: '',
          phone: '',
          bio: ''
        },
        avatarPreview: '',
        avatarFile: null,
        editProfileModal: null,
        uploadAvatarModal: null
      }
    },
    computed: {
      ...mapGetters('auth', ['user'])
    },
    methods: {
      ...mapActions('profile', ['updateUserProfile', 'uploadUserAvatar']),
      formatDate(date) {
        if (!date) return ''
        
        const d = new Date(date)
        return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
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
      getActivityIcon(type) {
        switch (type) {
          case 'course':
            return 'bi bi-book text-primary'
          case 'note':
            return 'bi bi-journal-text text-success'
          case 'achievement':
            return 'bi bi-trophy text-warning'
          default:
            return 'bi bi-circle text-secondary'
        }
      },
      showEditProfileModal() {
        this.editForm = {
          username: this.user.username,
          email: this.user.email,
          phone: this.user.phone || '',
          bio: this.user.bio || ''
        }
        this.editProfileModal.show()
      },
      async updateProfile() {
        try {
          await this.updateUserProfile(this.editForm)
          
          // 关闭模态框
          this.editProfileModal.hide()
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '个人资料已更新', type: 'success' })
        } catch (error) {
          console.error('更新个人资料失败:', error)
          this.$store.dispatch('setError', { message: '更新个人资料失败', type: 'danger' })
        }
      },
      showUploadAvatarModal() {
        this.avatarPreview = ''
        this.avatarFile = null
        this.uploadAvatarModal.show()
      },
      handleAvatarUpload(event) {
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
        
        this.avatarFile = file
        this.avatarPreview = URL.createObjectURL(file)
      },
      async uploadAvatar() {
        if (!this.avatarFile) {
          this.$store.dispatch('setError', { message: '请选择要上传的图片', type: 'warning' })
          return
        }
        
        try {
          const formData = new FormData()
          formData.append('avatar', this.avatarFile)
          
          await this.uploadUserAvatar(formData)
          
          // 关闭模态框
          this.uploadAvatarModal.hide()
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '头像已更新', type: 'success' })
        } catch (error) {
          console.error('上传头像失败:', error)
          this.$store.dispatch('setError', { message: '上传头像失败', type: 'danger' })
        }
      },
      handleCourseClick(course) {
        this.$router.push(`/courses/${course.id}`)
      },
      handleFavoriteClick(item) {
        if (item.type === 'course') {
          this.$router.push(`/courses/${item.id}`)
        } else if (item.type === 'note') {
          // 这里应该跳转到笔记详情页
          console.log('查看笔记:', item)
        }
      },
      handleNoteClick(note) {
        // 这里应该跳转到笔记详情页
        console.log('查看笔记:', note)
      }
    },
    mounted() {
      // 初始化模态框
      this.editProfileModal = new Modal(document.getElementById('editProfileModal'))
      this.uploadAvatarModal = new Modal(document.getElementById('uploadAvatarModal'))
    }
  }
  </script>
  
  <style scoped>
  .user-profile .card {
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  }
  
  .nav-tabs {
    margin-bottom: 1rem;
  }
  
  .stat-value {
    font-size: 1.5rem;
    font-weight: 600;
    color: #4e73df;
  }
  
  .stat-label {
    font-size: 0.9rem;
    color: #6c757d;
  }
  
  .activity-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .activity-item {
    display: flex;
    align-items: center;
    padding: 0.75rem;
    background-color: #f8f9fc;
    border-radius: 0.35rem;
  }
  
  .activity-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: #eaecf4;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 1rem;
    font-size: 1.2rem;
  }
  
  .activity-content {
    flex-grow: 1;
  }
  
  .activity-title {
    font-weight: 500;
    margin-bottom: 0.25rem;
  }
  
  .activity-time {
    font-size: 0.85rem;
    color: #6c757d;
  }
  
  .progress-overview {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .progress-item {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .progress-info {
    display: flex;
    justify-content: space-between;
  }
  
  .progress-title {
    font-weight: 500;
  }
  
  .progress-stats {
    font-size: 0.85rem;
    color: #6c757d;
  }
  
  .progress-bar {
    height: 0.5rem;
  }
  
  .avatar-preview {
    margin-bottom: 1rem;
  }
  
  .avatar-preview img {
    border-radius: 50%;
    border: 2px solid #eaecf4;
  }
  </style>
  