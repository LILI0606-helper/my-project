<template>
    <div class="dashboard">
      <h1 class="h2">仪表盘</h1>
      <div class="row">
        <div class="col-xl-3 col-md-6 mb-4">
          <div class="card border-left-primary shadow h-100 py-2">
            <div class="card-body">
              <div class="row no-gutters align-items-center">
                <div class="col mr-2">
                  <div class="text-xs font-weight-bold text-primary text-uppercase mb-1">学习时长</div>
                  <div class="h5 mb-0 font-weight-bold text-gray-800">{{ studyTime }} 小时</div>
                </div>
                <div class="col-auto">
                  <i class="bi bi-clock-history fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div class="col-xl-3 col-md-6 mb-4">
          <div class="card border-left-success shadow h-100 py-2">
            <div class="card-body">
              <div class="row no-gutters align-items-center">
                <div class="col mr-2">
                  <div class="text-xs font-weight-bold text-success text-uppercase mb-1">完成课程</div>
                  <div class="h5 mb-0 font-weight-bold text-gray-800">{{ completedCourses }}</div>
                </div>
                <div class="col-auto">
                  <i class="bi bi-check-circle fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div class="col-xl-3 col-md-6 mb-4">
          <div class="card border-left-info shadow h-100 py-2">
            <div class="card-body">
              <div class="row no-gutters align-items-center">
                <div class="col mr-2">
                  <div class="text-xs font-weight-bold text-info text-uppercase mb-1">学习积分</div>
                  <div class="h5 mb-0 font-weight-bold text-gray-800">{{ points }}</div>
                </div>
                <div class="col-auto">
                  <i class="bi bi-star fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div class="col-xl-3 col-md-6 mb-4">
          <div class="card border-left-warning shadow h-100 py-2">
            <div class="card-body">
              <div class="row no-gutters align-items-center">
                <div class="col mr-2">
                  <div class="text-xs font-weight-bold text-warning text-uppercase mb-1">连续学习</div>
                  <div class="h5 mb-0 font-weight-bold text-gray-800">{{ streak }} 天</div>
                </div>
                <div class="col-auto">
                  <i class="bi bi-fire fa-2x text-gray-300"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <div class="row">
        <div class="col-xl-8 col-lg-7">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">学习进度</h6>
            </div>
            <div class="card-body">
              <div class="chart-area">
                <canvas id="studyProgressChart"></canvas>
              </div>
            </div>
          </div>
        </div>
  
        <div class="col-xl-4 col-lg-5">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">最近课程</h6>
            </div>
            <div class="card-body">
              <div class="list-group">
                <a v-for="course in recentCourses" :key="course.id" href="#" class="list-group-item list-group-item-action">
                  <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1">{{ course.title }}</h5>
                    <small>{{ course.lastAccessed }}</small>
                  </div>
                  <p class="mb-1">{{ course.description }}</p>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" :style="{ width: course.progress + '%' }" :aria-valuenow="course.progress" aria-valuemin="0" aria-valuemax="100">{{ course.progress }}%</div>
                  </div>
                </a>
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
    name: 'Dashboard',
    data() {
      return {
        studyTime: 24,
        completedCourses: 5,
        points: 1280,
        streak: 7,
        recentCourses: [
          {
            id: 1,
            title: '高等数学',
            description: '微积分基础',
            progress: 65,
            lastAccessed: '2天前'
          },
          {
            id: 2,
            title: '线性代数',
            description: '矩阵与向量',
            progress: 40,
            lastAccessed: '3天前'
          },
          {
            id: 3,
            title: '概率论',
            description: '概率分布与统计',
            progress: 85,
            lastAccessed: '1天前'
          }
        ]
      }
    },
    computed: {
      ...mapGetters('auth', ['user'])
    },
    methods: {
      ...mapActions('profile', ['fetchUserStats']),
      initChart() {
        const ctx = document.getElementById('studyProgressChart').getContext('2d')
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            datasets: [{
              label: '学习时长 (分钟)',
              data: [30, 45, 60, 40, 75, 90, 65],
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              borderColor: 'rgba(54, 162, 235, 1)',
              borderWidth: 1,
              tension: 0.3
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        })
      }
    },
    mounted() {
      this.fetchUserStats()
      this.$nextTick(() => {
        this.initChart()
      })
    }
  }
  </script>
  
  <style scoped>
  .dashboard {
    padding: 20px 0;
  }
  
  .border-left-primary {
    border-left: 0.25rem solid #4e73df !important;
  }
  
  .border-left-success {
    border-left: 0.25rem solid #1cc88a !important;
  }
  
  .border-left-info {
    border-left: 0.25rem solid #36b9cc !important;
  }
  
  .border-left-warning {
    border-left: 0.25rem solid #f6c23e !important;
  }
  
  .text-xs {
    font-size: 0.7rem;
  }
  
  .chart-area {
    height: 300px;
    width: 100%;
  }
  </style>
  