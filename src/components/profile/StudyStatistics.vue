<template>
    <div class="study-statistics">
      <div class="row mb-4">
        <div class="col-md-3 col-sm-6 mb-4">
          <div class="stat-card">
            <div class="stat-icon bg-primary">
              <i class="bi bi-clock-history"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ stats.totalHours }}</div>
              <div class="stat-label">总学习时长(小时)</div>
              <div class="stat-change" :class="getChangeClass(stats.hoursChange)">
                <i :class="getChangeIcon(stats.hoursChange)"></i>
                {{ Math.abs(stats.hoursChange) }}%
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-3 col-sm-6 mb-4">
          <div class="stat-card">
            <div class="stat-icon bg-success">
              <i class="bi bi-book"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ stats.completedCourses }}</div>
              <div class="stat-label">完成课程</div>
              <div class="stat-change" :class="getChangeClass(stats.coursesChange)">
                <i :class="getChangeIcon(stats.coursesChange)"></i>
                {{ Math.abs(stats.coursesChange) }}%
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-3 col-sm-6 mb-4">
          <div class="stat-card">
            <div class="stat-icon bg-info">
              <i class="bi bi-calendar-check"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ stats.studyDays }}</div>
              <div class="stat-label">学习天数</div>
              <div class="stat-change" :class="getChangeClass(stats.daysChange)">
                <i :class="getChangeIcon(stats.daysChange)"></i>
                {{ Math.abs(stats.daysChange) }}%
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-3 col-sm-6 mb-4">
          <div class="stat-card">
            <div class="stat-icon bg-warning">
              <i class="bi bi-fire"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ stats.streak }}</div>
              <div class="stat-label">连续学习(天)</div>
              <div class="stat-change" :class="getChangeClass(stats.streakChange)">
                <i :class="getChangeIcon(stats.streakChange)"></i>
                {{ Math.abs(stats.streakChange) }}%
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="row">
        <div class="col-lg-8">
          <div class="card mb-4">
            <div class="card-header d-flex justify-content-between align-items-center">
              <h5 class="mb-0">学习趋势</h5>
              <div class="btn-group" role="group">
                <button type="button" class="btn btn-sm btn-outline-primary" :class="{ active: chartPeriod === 'week' }" @click="chartPeriod = 'week'">周</button>
                <button type="button" class="btn btn-sm btn-outline-primary" :class="{ active: chartPeriod === 'month' }" @click="chartPeriod = 'month'">月</button>
                <button type="button" class="btn btn-sm btn-outline-primary" :class="{ active: chartPeriod === 'year' }" @click="chartPeriod = 'year'">年</button>
              </div>
            </div>
            <div class="card-body">
              <div class="chart-container" style="height: 300px;">
                <canvas id="studyTrendChart"></canvas>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-lg-4">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">学习分布</h5>
            </div>
            <div class="card-body">
              <div class="chart-container" style="height: 300px;">
                <canvas id="studyDistributionChart"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="row">
        <div class="col-lg-6">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">课程进度</h5>
            </div>
            <div class="card-body">
              <div class="course-progress-list">
                <div class="course-progress-item" v-for="course in courseProgress" :key="course.id">
                  <div class="d-flex justify-content-between mb-1">
                    <span>{{ course.title }}</span>
                    <span>{{ course.progress }}%</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" :class="getProgressBarClass(course.progress)" role="progressbar" :style="{ width: course.progress + '%' }" :aria-valuenow="course.progress" aria-valuemin="0" aria-valuemax="100"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-lg-6">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">学习目标</h5>
            </div>
            <div class="card-body">
              <div class="study-goals">
                <div class="goal-item" v-for="goal in studyGoals" :key="goal.id">
                  <div class="goal-header">
                    <div class="goal-title">{{ goal.title }}</div>
                    <div class="goal-status" :class="{ 'text-success': goal.completed, 'text-warning': !goal.completed }">
                      <i :class="goal.completed ? 'bi bi-check-circle-fill' : 'bi bi-clock'"></i>
                    </div>
                  </div>
                  <div class="goal-progress">
                    <div class="progress">
                      <div class="progress-bar" :class="getProgressBarClass(goal.progress)" role="progressbar" :style="{ width: goal.progress + '%' }" :aria-valuenow="goal.progress" aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                    <div class="goal-meta">
                      <span>{{ goal.progress }}%</span>
                      <span>截止: {{ formatDate(goal.deadline) }}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="text-center mt-3">
                <button class="btn btn-primary" @click="showAddGoalModal">
                  <i class="bi bi-plus-circle"></i> 添加目标
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 添加学习目标模态框 -->
      <div class="modal fade" id="addGoalModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">添加学习目标</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="addGoal">
                <div class="mb-3">
                  <label for="goal-title" class="form-label">目标标题</label>
                  <input type="text" class="form-control" id="goal-title" v-model="newGoal.title" required>
                </div>
                
                <div class="mb-3">
                  <label for="goal-description" class="form-label">目标描述</label>
                  <textarea class="form-control" id="goal-description" rows="3" v-model="newGoal.description"></textarea>
                </div>
                
                <div class="mb-3">
                  <label for="goal-deadline" class="form-label">截止日期</label>
                  <input type="date" class="form-control" id="goal-deadline" v-model="newGoal.deadline" required>
                </div>
                
                <div class="mb-3">
                  <label for="goal-target" class="form-label">目标值</label>
                  <div class="input-group">
                    <input type="number" class="form-control" id="goal-target" v-model="newGoal.target" min="1" required>
                    <select class="form-select" v-model="newGoal.unit">
                      <option value="hours">小时</option>
                      <option value="courses">课程</option>
                      <option value="days">天数</option>
                    </select>
                  </div>
                </div>
                
                <div class="text-end">
                  <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">取消</button>
                  <button type="submit" class="btn btn-primary">添加</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex'
  import Chart from 'chart.js/auto'
  import { Modal } from 'bootstrap'
  
  export default {
    name: 'StudyStatistics',
    data() {
      return {
        stats: {
          totalHours: 42,
          hoursChange: 12.5,
          completedCourses: 5,
          coursesChange: 25,
          studyDays: 28,
          daysChange: 16.7,
          streak: 7,
          streakChange: 0
        },
        chartPeriod: 'week',
        courseProgress: [
          {
            id: 1,
            title: '高等数学',
            progress: 65
          },
          {
            id: 2,
            title: '线性代数',
            progress: 40
          },
          {
            id: 3,
            title: '概率论与数理统计',
            progress: 85
          },
          {
            id: 4,
            title: '数据结构与算法',
            progress: 30
          },
          {
            id: 5,
            title: '机器学习基础',
            progress: 20
          }
        ],
        studyGoals: [
          {
            id: 1,
            title: '完成《高等数学》课程',
            description: '在月底前完成高等数学的所有章节学习',
            deadline: '2023-06-30',
            progress: 65,
            completed: false
          },
          {
            id: 2,
            title: '累计学习100小时',
            description: '本季度累计学习时长达到100小时',
            deadline: '2023-06-30',
            progress: 42,
            completed: false
          },
          {
            id: 3,
            title: '连续学习30天',
            description: '保持每天学习的习惯，连续学习30天',
            deadline: '2023-07-15',
            progress: 23,
            completed: false
          }
        ],
        newGoal: {
          title: '',
          description: '',
          deadline: '',
          target: 1,
          unit: 'hours'
        },
        addGoalModal: null,
        studyTrendChart: null,
        studyDistributionChart: null
      }
    },
    computed: {
      ...mapGetters('auth', ['user']),
      chartData() {
        switch(this.chartPeriod) {
          case 'week':
            return {
              labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
              data: [1.5, 2.0, 1.8, 2.5, 3.0, 2.2, 1.8]
            }
          case 'month':
            return {
              labels: ['第1周', '第2周', '第3周', '第4周'],
              data: [12, 15, 18, 14]
            }
          case 'year':
            return {
              labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
              data: [35, 42, 38, 45, 52, 48]
            }
          default:
            return {
              labels: [],
              data: []
            }
        }
      }
    },
    methods: {
      ...mapActions('profile', ['addStudyGoal']),
      getChangeClass(change) {
        if (change > 0) {
          return 'text-success'
        } else if (change < 0) {
          return 'text-danger'
        } else {
          return 'text-secondary'
        }
      },
      getChangeIcon(change) {
        if (change > 0) {
          return 'bi bi-arrow-up'
        } else if (change < 0) {
          return 'bi bi-arrow-down'
        } else {
          return 'bi bi-dash'
        }
      },
      getProgressBarClass(progress) {
        if (progress === 100) {
          return 'bg-success'
        } else if (progress >= 70) {
          return 'bg-primary'
        } else if (progress >= 40) {
          return 'bg-info'
        } else if (progress > 0) {
          return 'bg-warning'
        } else {
          return 'bg-secondary'
        }
      },
      formatDate(date) {
        if (!date) return ''
        
        const d = new Date(date)
        return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
      },
      initStudyTrendChart() {
        const ctx = document.getElementById('studyTrendChart').getContext('2d')
        
        if (this.studyTrendChart) {
          this.studyTrendChart.destroy()
        }
        
        this.studyTrendChart = new Chart(ctx, {
          type: 'line',
          data: {
            labels: this.chartData.labels,
            datasets: [{
              label: '学习时长(小时)',
              data: this.chartData.data,
              backgroundColor: 'rgba(78, 115, 223, 0.2)',
              borderColor: 'rgba(78, 115, 223, 1)',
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
      initStudyDistributionChart() {
        const ctx = document.getElementById('studyDistributionChart').getContext('2d')
        
        if (this.studyDistributionChart) {
          this.studyDistributionChart.destroy()
        }
        
        this.studyDistributionChart = new Chart(ctx, {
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
      showAddGoalModal() {
        this.newGoal = {
          title: '',
          description: '',
          deadline: '',
          target: 1,
          unit: 'hours'
        }
        this.addGoalModal.show()
      },
      async addGoal() {
        try {
          await this.addStudyGoal({
            title: this.newGoal.title,
            description: this.newGoal.description,
            deadline: this.newGoal.deadline,
            target: this.newGoal.target,
            unit: this.newGoal.unit
          })
          
          // 关闭模态框
          this.addGoalModal.hide()
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '学习目标已添加', type: 'success' })
        } catch (error) {
          console.error('添加学习目标失败:', error)
          this.$store.dispatch('setError', { message: '添加学习目标失败', type: 'danger' })
        }
      }
    },
    mounted() {
      // 初始化模态框
      this.addGoalModal = new Modal(document.getElementById('addGoalModal'))
      
      // 初始化图表
      this.$nextTick(() => {
        this.initStudyTrendChart()
        this.initStudyDistributionChart()
      })
    },
    watch: {
      chartPeriod() {
        this.$nextTick(() => {
          this.initStudyTrendChart()
        })
      }
    },
    beforeDestroy() {
      // 销毁图表
      if (this.studyTrendChart) {
        this.studyTrendChart.destroy()
      }
      if (this.studyDistributionChart) {
        this.studyDistributionChart.destroy()
      }
    }
  }
  </script>
  
  <style scoped>
  .study-statistics .stat-card {
    background-color: #fff;
    border-radius: 0.35rem;
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
    padding: 1.25rem;
    display: flex;
    align-items: center;
    transition: transform 0.3s ease;
  }
  
  .study-statistics .stat-card:hover {
    transform: translateY(-5px);
  }
  
  .stat-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 1.25rem;
    font-size: 1.5rem;
    color: white;
  }
  
  .stat-icon.bg-primary {
    background-color: #4e73df;
  }
  
  .stat-icon.bg-success {
    background-color: #1cc88a;
  }
  
  .stat-icon.bg-info {
    background-color: #36b9cc;
  }
  
  .stat-icon.bg-warning {
    background-color: #f6c23e;
  }
  
  .stat-content {
    flex-grow: 1;
  }
  
  .stat-value {
    font-size: 1.5rem;
    font-weight: 600;
    color: #333;
  }
  
  .stat-label {
    font-size: 0.9rem;
    color: #6c757d;
  }
  
  .stat-change {
    font-size: 0.8rem;
    margin-top: 0.25rem;
  }
  
  .text-success {
    color: #1cc88a;
  }
  
  .text-danger {
    color: #e74a3b;
  }
  
  .text-secondary {
    color: #858796;
  }
  
  .card {
    border: none;
    border-radius: 0.35rem;
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  }
  
  .card-header {
    background-color: #f8f9fc;
    border-bottom: 1px solid #e3e6f0;
    padding: 0.75rem 1.25rem;
  }
  
  .card-body {
    padding: 1.25rem;
  }
  
  .chart-container {
    position: relative;
  }
  
  .course-progress-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .course-progress-item .progress {
    height: 0.5rem;
    background-color: #eaecf4;
    border-radius: 0.35rem;
  }
  
  .progress-bar {
    border-radius: 0.35rem;
  }
  
  .study-goals {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .goal-item {
    padding: 0.75rem;
    background-color: #f8f9fc;
    border-radius: 0.35rem;
  }
  
  .goal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }
  
  .goal-title {
    font-weight: 500;
  }
  
  .goal-progress {
    margin-top: 0.5rem;
  }
  
  .goal-progress .progress {
    height: 0.5rem;
    background-color: #eaecf4;
    border-radius: 0.35rem;
  }
  
  .goal-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    color: #6c757d;
    margin-top: 0.25rem;
  }
  </style>
  