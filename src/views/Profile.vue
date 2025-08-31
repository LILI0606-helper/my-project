<template>
    <div class="profile">
      <h1 class="h2 mb-4">个人中心</h1>
      
      <div class="row">
        <div class="col-md-4">
          <div class="card mb-4">
            <div class="card-body text-center">
              <img :src="user.avatar || 'https://picsum.photos/seed/avatar/150/150.jpg'" class="rounded-circle mb-3" alt="用户头像" width="150">
              <h4>{{ user.username }}</h4>
              <p class="text-muted">{{ user.email }}</p>
              <p class="text-muted">{{ user.role === 'admin' ? '管理员' : '普通用户' }}</p>
              <button class="btn btn-outline-primary btn-sm">编辑资料</button>
            </div>
          </div>
          
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">学习统计</h5>
            </div>
            <div class="card-body">
              <ul class="list-group list-group-flush">
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  学习总时长
                  <span class="badge bg-primary rounded-pill">{{ stats.totalHours }} 小时</span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  完成课程
                  <span class="badge bg-success rounded-pill">{{ stats.completedCourses }} 门</span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  学习积分
                  <span class="badge bg-warning rounded-pill">{{ stats.points }} 分</span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  连续学习
                  <span class="badge bg-info rounded-pill">{{ stats.streak }} 天</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-8">
          <ul class="nav nav-tabs" id="profileTab" role="tablist">
            <li class="nav-item" role="presentation">
              <button class="nav-link active" id="achievements-tab" data-bs-toggle="tab" data-bs-target="#achievements" type="button" role="tab" aria-controls="achievements" aria-selected="true">成就系统</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="favorites-tab" data-bs-toggle="tab" data-bs-target="#favorites" type="button" role="tab" aria-controls="favorites" aria-selected="false">收藏内容</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="notes-tab" data-bs-toggle="tab" data-bs-target="#notes" type="button" role="tab" aria-controls="notes" aria-selected="false">学习笔记</button>
            </li>
            <li class="nav-item" role="presentation">
              <button class="nav-link" id="progress-tab" data-bs-toggle="tab" data-bs-target="#progress" type="button" role="tab" aria-controls="progress" aria-selected="false">学习进度</button>
            </li>
          </ul>
          
          <div class="tab-content pt-3" id="profileTabContent">
            <div class="tab-pane fade show active" id="achievements" role="tabpanel" aria-labelledby="achievements-tab">
              <div class="row">
                <div class="col-md-4 mb-3" v-for="achievement in achievements" :key="achievement.id">
                  <div class="card h-100 text-center">
                    <div class="card-body">
                      <i :class="achievement.icon" class="fa-3x mb-3" :style="{ color: achievement.color }"></i>
                      <h5 class="card-title">{{ achievement.title }}</h5>
                      <p class="card-text">{{ achievement.description }}</p>
                      <span class="badge bg-success" v-if="achievement.unlocked">已解锁</span>
                      <span class="badge bg-secondary" v-else>未解锁</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="tab-pane fade" id="favorites" role="tabpanel" aria-labelledby="favorites-tab">
              <div class="list-group">
                <a href="#" class="list-group-item list-group-item-action" v-for="favorite in favorites" :key="favorite.id">
                  <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1">{{ favorite.title }}</h5>
                    <small>{{ favorite.date }}</small>
                  </div>
                  <p class="mb-1">{{ favorite.description }}</p>
                  <small>{{ favorite.type }}</small>
                </a>
              </div>
            </div>
            
            <div class="tab-pane fade" id="notes" role="tabpanel" aria-labelledby="notes-tab">
              <div class="mb-3">
                <button class="btn btn-primary">新建笔记</button>
              </div>
              <div class="list-group">
                <a href="#" class="list-group-item list-group-item-action" v-for="note in notes" :key="note.id">
                  <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1">{{ note.title }}</h5>
                    <small>{{ note.date }}</small>
                  </div>
                  <p class="mb-1">{{ note.content.substring(0, 100) }}...</p>
                  <small>{{ note.course }}</small>
                </a>
              </div>
            </div>
            
            <div class="tab-pane fade" id="progress" role="tabpanel" aria-labelledby="progress-tab">
              <div class="card mb-4">
                <div class="card-header">
                  <h5 class="mb-0">课程进度</h5>
                </div>
                <div class="card-body">
                  <div class="mb-3" v-for="course in courseProgress" :key="course.id">
                    <div class="d-flex justify-content-between mb-1">
                      <span>{{ course.title }}</span>
                      <span>{{ course.progress }}%</span>
                    </div>
                    <div class="progress">
                      <div class="progress-bar" role="progressbar" :style="{ width: course.progress + '%' }" :aria-valuenow="course.progress" aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="card">
                <div class="card-header">
                  <h5 class="mb-0">学习时间分布</h5>
                </div>
                <div class="card-body">
                  <canvas id="studyTimeChart" height="100"></canvas>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex'
  import Chart from 'chart.js/auto'
  
  export default {
    name: 'Profile',
    data() {
      return {
        stats: {
          totalHours: 42,
          completedCourses: 5,
          points: 1280,
          streak: 7
        },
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
            date: '2023-06-10',
            type: '课程内容'
          },
          {
            id: 2,
            title: '线性代数矩阵运算',
            description: '矩阵加减乘除、转置、逆矩阵等运算方法',
            date: '2023-06-08',
            type: '课程内容'
          },
          {
            id: 3,
            title: '概率分布公式汇总',
            description: '常见概率分布的概率密度函数和期望方差',
            date: '2023-06-05',
            type: '课程内容'
          },
          {
            id: 4,
            title: 'Vue.js 快速入门',
            description: 'Vue.js 是一个渐进式 JavaScript 框架，用于构建用户界面...',
            date: '2023-06-15',
            type: '课程'
          }
        ],
        studyTimeChart: null
      }
    },
    computed: {
      ...mapGetters({
        user: 'auth/user'
      })
    },
    mounted() {
      this.initStudyTimeChart()
    },
    methods: {
      ...mapActions({
        fetchUserProfile: 'auth/fetchUserProfile'
      }),
      initStudyTimeChart() {
        const ctx = document.getElementById('studyTimeChart').getContext('2d')
        this.studyTimeChart = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            datasets: [{
              label: '学习时间(小时)',
              data: [2, 3, 1.5, 4, 2.5, 5, 3.5],
              backgroundColor: '#4e73df',
              borderColor: '#4e73df',
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: function(value) {
                    return value + ' h'
                  }
                }
              }
            }
          }
        })
      }
    },
    created() {
      this.fetchUserProfile()
    },
    beforeDestroy() {
      if (this.studyTimeChart) {
        this.studyTimeChart.destroy()
      }
    }
  }
  </script>