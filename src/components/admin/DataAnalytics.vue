<template>
    <div class="data-analytics">
      <div class="row">
        <div class="col-xl-6 col-lg-7">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">用户增长趋势</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="updateUserGrowthChart('week')">周视图</a></li>
                  <li><a class="dropdown-item" href="#" @click="updateUserGrowthChart('month')">月视图</a></li>
                  <li><a class="dropdown-item" href="#" @click="updateUserGrowthChart('year')">年视图</a></li>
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
  
        <div class="col-xl-6 col-lg-5">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">课程类型分布</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="refreshCourseTypeChart">刷新</a></li>
                  <li><a class="dropdown-item" href="#">导出数据</a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <div class="chart-pie">
                <canvas id="courseTypeChart"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <div class="row">
        <div class="col-xl-6 col-lg-7">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">学习时长统计</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="updateStudyTimeChart('week')">周视图</a></li>
                  <li><a class="dropdown-item" href="#" @click="updateStudyTimeChart('month')">月视图</a></li>
                  <li><a class="dropdown-item" href="#" @click="updateStudyTimeChart('year')">年视图</a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <div class="chart-bar">
                <canvas id="studyTimeChart"></canvas>
              </div>
            </div>
          </div>
        </div>
  
        <div class="col-xl-6 col-lg-5">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">课程完成率</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="refreshCompletionRateChart">刷新</a></li>
                  <li><a class="dropdown-item" href="#">导出数据</a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <div class="chart-horizontal-bar">
                <canvas id="completionRateChart"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <div class="row">
        <div class="col-xl-12 col-lg-12">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">热门课程排行</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="refreshPopularCourses">刷新</a></li>
                  <li><a class="dropdown-item" href="#">导出数据</a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-bordered" width="100%" cellspacing="0">
                  <thead>
                    <tr>
                      <th>排名</th>
                      <th>课程名称</th>
                      <th>类型</th>
                      <th>学习人数</th>
                      <th>完成率</th>
                      <th>平均评分</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(course, index) in popularCourses" :key="course.id">
                      <td>{{ index + 1 }}</td>
                      <td>{{ course.title }}</td>
                      <td>
                        <span class="badge bg-primary" v-if="course.type === 'public'">公共课</span>
                        <span class="badge bg-success" v-else-if="course.type === 'major'">专业课</span>
                        <span class="badge bg-info" v-else>选修课</span>
                      </td>
                      <td>{{ course.students }}</td>
                      <td>{{ course.completionRate }}%</td>
                      <td>
                        <div class="text-warning">
                          <i class="bi bi-star-fill"></i>
                          <i class="bi bi-star-fill"></i>
                          <i class="bi bi-star-fill"></i>
                          <i class="bi bi-star-fill"></i>
                          <i class="bi bi-star-half"></i>
                          {{ course.rating }}
                        </div>
                      </td>
                      <td>
                        <button class="btn btn-sm btn-outline-primary">查看详情</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <div class="row">
        <div class="col-xl-6 col-lg-7">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">用户活跃度</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="updateUserActivityChart('week')">周视图</a></li>
                  <li><a class="dropdown-item" href="#" @click="updateUserActivityChart('month')">月视图</a></li>
                  <li><a class="dropdown-item" href="#" @click="updateUserActivityChart('year')">年视图</a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <div class="chart-area">
                <canvas id="userActivityChart"></canvas>
              </div>
            </div>
          </div>
        </div>
  
        <div class="col-xl-6 col-lg-5">
          <div class="card shadow mb-4">
            <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 class="m-0 font-weight-bold text-primary">学习工具使用情况</h6>
              <div class="dropdown no-arrow">
                <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                  <i class="bi bi-three-dots-vertical fs-5 text-gray-400"></i>
                </a>
                <ul class="dropdown-menu dropdown-menu-end shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                  <li><a class="dropdown-item" href="#" @click="refreshToolUsageChart">刷新</a></li>
                  <li><a class="dropdown-item" href="#">导出数据</a></li>
                </ul>
              </div>
            </div>
            <div class="card-body">
              <div class="chart-pie">
                <canvas id="toolUsageChart"></canvas>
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
    name: 'DataAnalytics',
    data() {
      return {
        userGrowthChart: null,
        courseTypeChart: null,
        studyTimeChart: null,
        completionRateChart: null,
        userActivityChart: null,
        toolUsageChart: null,
        userGrowthChartType: 'month',
        studyTimeChartType: 'month',
        userActivityChartType: 'month',
        popularCourses: [
          {
            id: 1,
            title: '高等数学',
            type: 'public',
            students: 542,
            completionRate: 65,
            rating: 4.5
          },
          {
            id: 2,
            title: '数据结构与算法',
            type: 'major',
            students: 387,
            completionRate: 42,
            rating: 4.7
          },
          {
            id: 3,
            title: '机器学习基础',
            type: 'major',
            students: 298,
            completionRate: 38,
            rating: 4.6
          },
          {
            id: 4,
            title: '概率论与数理统计',
            type: 'public',
            students: 256,
            completionRate: 75,
            rating: 4.3
          },
          {
            id: 5,
            title: '线性代数',
            type: 'public',
            students: 224,
            completionRate: 58,
            rating: 4.2
          }
        ]
      }
    },
    computed: {
      ...mapGetters('auth', ['user'])
    },
    methods: {
      ...mapActions('admin', ['fetchAnalyticsData']),
      initUserGrowthChart() {
        const ctx = document.getElementById('userGrowthChart').getContext('2d')
        
        let labels, data
        
        switch(this.userGrowthChartType) {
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
        
        if (this.userGrowthChart) {
          this.userGrowthChart.destroy()
        }
        
        this.userGrowthChart = new Chart(ctx, {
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
      initCourseTypeChart() {
        const ctx = document.getElementById('courseTypeChart').getContext('2d')
        
        if (this.courseTypeChart) {
          this.courseTypeChart.destroy()
        }
        
        this.courseTypeChart = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: ['公共课', '专业课', '选修课'],
            datasets: [{
              data: [45, 35, 20],
              backgroundColor: [
                '#4e73df',
                '#1cc88a',
                '#36b9cc'
              ],
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'right'
              },
              tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: '#4e73df',
                bodyColor: '#5a5c69',
                borderColor: '#dddfeb',
                borderWidth: 1,
                padding: 15,
                displayColors: true,
                caretPadding: 10
              }
            }
          }
        })
      },
      initStudyTimeChart() {
        const ctx = document.getElementById('studyTimeChart').getContext('2d')
        
        let labels, data
        
        switch(this.studyTimeChartType) {
          case 'week':
            labels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
            data = [120, 150, 180, 140, 200, 160, 130]
            break
          case 'month':
            labels = ['第1周', '第2周', '第3周', '第4周']
            data = [980, 1120, 1050, 1200]
            break
          case 'year':
            labels = ['1月', '2月', '3月', '4月', '5月', '6月']
            data = [3800, 4200, 4500, 4800, 5200, 5500]
            break
        }
        
        if (this.studyTimeChart) {
          this.studyTimeChart.destroy()
        }
        
        this.studyTimeChart = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: labels,
            datasets: [{
              label: '学习时长（分钟）',
              data: data,
              backgroundColor: 'rgba(28, 200, 138, 0.2)',
              borderColor: 'rgba(28, 200, 138, 1)',
              borderWidth: 1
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
                titleColor: '#1cc88a',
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
      initCompletionRateChart() {
        const ctx = document.getElementById('completionRateChart').getContext('2d')
        
        if (this.completionRateChart) {
          this.completionRateChart.destroy()
        }
        
        this.completionRateChart = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['高等数学', '线性代数', '概率论', '数据结构', '机器学习'],
            datasets: [{
              label: '完成率',
              data: [65, 58, 75, 42, 38],
              backgroundColor: [
                'rgba(54, 162, 235, 0.2)',
                'rgba(28, 200, 138, 0.2)',
                'rgba(246, 194, 62, 0.2)',
                'rgba(231, 74, 59, 0.2)',
                'rgba(133, 135, 150, 0.2)'
              ],
              borderColor: [
                'rgba(54, 162, 235, 1)',
                'rgba(28, 200, 138, 1)',
                'rgba(246, 194, 62, 1)',
                'rgba(231, 74, 59, 1)',
                'rgba(133, 135, 150, 1)'
              ],
              borderWidth: 1
            }]
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                beginAtZero: true,
                max: 100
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
                caretPadding: 10,
                callbacks: {
                  label: function(context) {
                    return context.parsed.x + '%'
                  }
                }
              }
            }
          }
        })
      },
      initUserActivityChart() {
        const ctx = document.getElementById('userActivityChart').getContext('2d')
        
        let labels, data1, data2
        
        switch(this.userActivityChartType) {
          case 'week':
            labels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
            data1 = [120, 150, 180, 140, 200, 160, 130]
            data2 = [80, 90, 110, 95, 130, 105, 85]
            break
          case 'month':
            labels = ['第1周', '第2周', '第3周', '第4周']
            data1 = [980, 1120, 1050, 1200]
            data2 = [650, 720, 680, 750]
            break
          case 'year':
            labels = ['1月', '2月', '3月', '4月', '5月', '6月']
          data1 = [3800, 4200, 4500, 4800, 5200, 5500]
          data2 = [2500, 2800, 3000, 3200, 3500, 3800]
          break
      }
      
      if (this.userActivityChart) {
        this.userActivityChart.destroy()
      }
      
      this.userActivityChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: '活跃用户',
              data: data1,
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              borderColor: 'rgba(54, 162, 235, 1)',
              borderWidth: 1,
              tension: 0.3,
              fill: true
            },
            {
              label: '新增用户',
              data: data2,
              backgroundColor: 'rgba(28, 200, 138, 0.2)',
              borderColor: 'rgba(28, 200, 138, 1)',
              borderWidth: 1,
              tension: 0.3,
              fill: true
            }
          ]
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
            tooltip: {
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              titleColor: '#4e73df',
              bodyColor: '#5a5c69',
              borderColor: '#dddfeb',
              borderWidth: 1,
              padding: 15,
              displayColors: true,
              caretPadding: 10
            }
          }
        }
      })
    },
    initToolUsageChart() {
      const ctx = document.getElementById('toolUsageChart').getContext('2d')
      
      if (this.toolUsageChart) {
        this.toolUsageChart.destroy()
      }
      
      this.toolUsageChart = new Chart(ctx, {
        type: 'pie',
        data: {
          labels: ['AI押题', '扫描学习', '背诵模式', '团队学习'],
          datasets: [{
            data: [35, 25, 20, 20],
            backgroundColor: [
              '#4e73df',
              '#1cc88a',
              '#f6c23e',
              '#36b9cc'
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'right'
            },
            tooltip: {
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              titleColor: '#4e73df',
              bodyColor: '#5a5c69',
              borderColor: '#dddfeb',
              borderWidth: 1,
              padding: 15,
              displayColors: true,
              caretPadding: 10,
              callbacks: {
                label: function(context) {
                  return context.label + ': ' + context.parsed + '%'
                }
              }
            }
          }
        }
      })
    },
    updateUserGrowthChart(type) {
      this.userGrowthChartType = type
      this.initUserGrowthChart()
    },
    updateStudyTimeChart(type) {
      this.studyTimeChartType = type
      this.initStudyTimeChart()
    },
    updateUserActivityChart(type) {
      this.userActivityChartType = type
      this.initUserActivityChart()
    },
    refreshCourseTypeChart() {
      this.initCourseTypeChart()
      this.$store.dispatch('setError', { message: '课程类型分布图表已刷新', type: 'success' })
    },
    refreshCompletionRateChart() {
      this.initCompletionRateChart()
      this.$store.dispatch('setError', { message: '课程完成率图表已刷新', type: 'success' })
    },
    refreshPopularCourses() {
      // 模拟刷新热门课程数据
      this.$store.dispatch('setError', { message: '热门课程数据已刷新', type: 'success' })
    },
    refreshToolUsageChart() {
      this.initToolUsageChart()
      this.$store.dispatch('setError', { message: '学习工具使用情况图表已刷新', type: 'success' })
    }
  },
  mounted() {
    this.fetchAnalyticsData()
    this.$nextTick(() => {
      this.initUserGrowthChart()
      this.initCourseTypeChart()
      this.initStudyTimeChart()
      this.initCompletionRateChart()
      this.initUserActivityChart()
      this.initToolUsageChart()
    })
  },
  beforeDestroy() {
    if (this.userGrowthChart) {
      this.userGrowthChart.destroy()
    }
    if (this.courseTypeChart) {
      this.courseTypeChart.destroy()
    }
    if (this.studyTimeChart) {
      this.studyTimeChart.destroy()
    }
    if (this.completionRateChart) {
      this.completionRateChart.destroy()
    }
    if (this.userActivityChart) {
      this.userActivityChart.destroy()
    }
    if (this.toolUsageChart) {
      this.toolUsageChart.destroy()
    }
  }
}
</script>

<style scoped>
.data-analytics .card {
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
}

.chart-area,
.chart-bar,
.chart-horizontal-bar,
.chart-pie {
  height: 300px;
  width: 100%;
}

.table-responsive {
  max-height: 400px;
  overflow-y: auto;
}

.text-warning {
  color: #f6c23e !important;
}
</style>
  