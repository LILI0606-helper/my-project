<template>
    <div class="admin-dashboard">
      <div class="row">
        <div class="col-xl-3 col-md-6 mb-4">
          <div class="card border-left-primary shadow h-100 py-2">
            <div class="card-body">
              <div class="row no-gutters align-items-center">
                <div class="col mr-2">
                  <div class="text-xs font-weight-bold text-primary text-uppercase mb-1">总用户数</div>
                  <div class="h5 mb-0 font-weight-bold text-gray-800">{{ stats.totalUsers }}</div>
                </div>
                <div class="col-auto">
                  <i class="bi bi-people fs-2 text-gray-300"></i>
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
                  <div class="text-xs font-weight-bold text-success text-uppercase mb-1">总课程数</div>
                  <div class="h5 mb-0 font-weight-bold text-gray-800">{{ stats.totalCourses }}</div>
                </div>
                <div class="col-auto">
                  <i class="bi bi-book fs-2 text-gray-300"></i>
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
                  <div class="text-xs font-weight-bold text-info text-uppercase mb-1">今日活跃</div>
                  <div class="h5 mb-0 font-weight-bold text-gray-800">{{ stats.activeToday }}</div>
                </div>
                <div class="col-auto">
                  <i class="bi bi-graph-up fs-2 text-gray-300"></i>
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
                  <div class="text-xs font-weight-bold text-warning text-uppercase mb-1">待审核内容</div>
                  <div class="h5 mb-0 font-weight-bold text-gray-800">{{ stats.pendingReview }}</div>
                </div>
                <div class="col-auto">
                  <i class="bi bi-exclamation-triangle fs-2 text-gray-300"></i>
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
              <h6 class="m-0 font-weight-bold text-primary">用户增长趋势</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="updateChart('week')">周视图</a></li>
                  <li><a class="dropdown-item" href="#" @click="updateChart('month')">月视图</a></li>
                  <li><a class="dropdown-item" href="#" @click="updateChart('year')">年视图</a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <div class="chart-area">
                <canvas id="userGrowthChart"></canvas>
              </div>
            </div>
          </div>
        </div>
  
        <div class="col-xl-4 col-lg-5">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">热门课程</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="refreshPopularCourses">刷新</a></li>
                  <li><a class="dropdown-item" href="#">查看全部</a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <div class="list-group">
                <a href="#" class="list-group-item list-group-item-action" v-for="course in popularCourses" :key="course.id">
                  <div class="d-flex w-100 justify-content-between">
                    <h5 class="mb-1">{{ course.title }}</h5>
                    <small>{{ course.students }}人学习</small>
                  </div>
                  <p class="mb-1">{{ course.category }}</p>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" :style="{ width: course.completionRate + '%' }" :aria-valuenow="course.completionRate" aria-valuemin="0" aria-valuemax="100">{{ course.completionRate }}%完成率</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <div class="row">
        <div class="col-lg-6">
          <div class="card shadow mb-4">
            <div class="card-header py-3">
              <h6 class="m-0 font-weight-bold text-primary">最新用户</h6>
            </div>
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-bordered" width="100%" cellspacing="0">
                  <thead>
                    <tr>
                      <th>用户名</th>
                      <th>邮箱</th>
                      <th>注册时间</th>
                      <th>状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="user in recentUsers" :key="user.id">
                      <td>{{ user.username }}</td>
                      <td>{{ user.email }}</td>
                      <td>{{ user.registerDate }}</td>
                      <td>
                        <span class="badge bg-success" v-if="user.status === 'active'">活跃</span>
                        <span class="badge bg-secondary" v-else>未激活</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-lg-6">
          <div class="card shadow mb-4">
            <div class="card-header py-3">
              <h6 class="m-0 font-weight-bold text-primary">系统日志</h6>
            </div>
            <div class="card-body">
              <div class="list-group">
                <a href="#" class="list-group-item list-group-item-action" v-for="log in systemLogs" :key="log.id">
                  <div class="d-flex w-100 justify-content-between">
                    <h6 class="mb-1">{{ log.action }}</h6>
                    <small class="text-muted">{{ log.time }}</small>
                  </div>
                  <p class="mb-1">{{ log.details }}</p>
                  <small>{{ log.user }}</small>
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
    name: 'AdminDashboard',
    data() {
      return {
        stats: {
          totalUsers: 1242,
          totalCourses: 56,
          activeToday: 324,
          pendingReview: 12
        },
        popularCourses: [
          {
            id: 1,
            title: '高等数学',
            category: '公共课',
            students: 542,
            completionRate: 65
          },
          {
            id: 2,
            title: '数据结构与算法',
            category: '专业课',
            students: 387,
            completionRate: 42
          },
          {
            id: 3,
            title: '机器学习基础',
            category: '专业课',
            students: 298,
            completionRate: 38
          },
          {
            id: 4,
            title: '概率论与数理统计',
            category: '公共课',
            students: 256,
            completionRate: 75
          }
        ],
        recentUsers: [
          {
            id: 1,
            username: 'user001',
            email: 'user001@example.com',
            registerDate: '2023-06-15',
            status: 'active'
          },
          {
            id: 2,
            username: 'user002',
            email: 'user002@example.com',
            registerDate: '2023-06-14',
            status: 'active'
          },
          {
            id: 3,
            username: 'user003',
            email: 'user003@example.com',
            registerDate: '2023-06-13',
            status: 'inactive'
          },
          {
            id: 4,
            username: 'user004',
            email: 'user004@example.com',
            registerDate: '2023-06-12',
            status: 'active'
          }
        ],
        systemLogs: [
          {
            id: 1,
            action: '用户登录',
            details: '用户 admin 登录系统',
            time: '2023-06-15 14:30:22',
            user: 'admin'
          },
          {
            id: 2,
            action: '创建课程',
            details: '创建了新课程 "深度学习进阶"',
            time: '2023-06-15 10:15:43',
            user: 'teacher001'
          },
          {
            id: 3,
            action: '审核内容',
            details: '审核通过了用户上传的学习资料',
            time: '2023-06-14 16:22:18',
            user: 'admin'
          },
          {
            id: 4,
            action: '用户注册',
            details: '新用户 user004 注册成功',
            time: '2023-06-14 09:45:33',
            user: 'system'
          }
        ],
        chart: null,
        chartType: 'week'
      }
    },
    computed: {
      ...mapGetters('auth', ['user'])
    },
    methods: {
      ...mapActions('admin', ['fetchDashboardStats']),
      initChart() {
        const ctx = document.getElementById('userGrowthChart').getContext('2d')
        
        let labels, data
        
        switch(this.chartType) {
          case 'week':
            labels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
            data = [65, 78, 90, 81, 96, 105, 120]
            break
          case 'month':
            labels = ['第1周', '第2周', '第3周', '第4周']
            data = [420, 532, 610, 725]
            break
          case 'year':
            labels = ['1月', '2月', '3月', '4月', '5月', '6月']
            data = [1200, 1350, 1420, 1580, 1720, 1850]
            break
        }
        
        if (this.chart) {
          this.chart.destroy()
        }
        
        this.chart = new Chart(ctx, {
          type: 'line',
          data: {
            labels: labels,
            datasets: [{
              label: '新增用户',
              data: data,
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              borderColor: 'rgba(54, 162, 235, 1)',
              borderWidth: 1,
              tension: 0.3,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: {
                beginAtZero: true
              }
            },
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: '#4e73df',
                bodyColor: '#5a5c69',
                borderColor: '#dddfeb',
                borderWidth: 1,
                padding: 15,
                displayColors: false,
                caretPadding: 10
              }
            }
          }
        })
      },
      updateChart(type) {
        this.chartType = type
        this.initChart()
      },
      refreshPopularCourses() {
        // 模拟刷新热门课程
        this.$store.dispatch('setError', { message: '热门课程已刷新', type: 'success' })
      }
    },
    mounted() {
      this.fetchDashboardStats()
      this.$nextTick(() => {
        this.initChart()
      })
    },
    beforeDestroy() {
      if (this.chart) {
        this.chart.destroy()
      }
    }
  }
  </script>
  
  <style scoped>
  .admin-dashboard .card {
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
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
  </style>
  