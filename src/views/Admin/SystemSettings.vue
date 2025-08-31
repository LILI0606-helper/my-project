<template>
  <div>
    <v-row>
      <v-col cols="12" sm="6" md="3">
        <v-card>
          <v-card-text class="d-flex align-center">
            <v-avatar size="44" color="primary" rounded class="elevation-1">
              <v-icon dark color="white">
                mdi-account-group
              </v-icon>
            </v-avatar>
            <div class="ms-3">
              <p class="text-xs mb-0">
                总用户数
              </p>
              <h3 class="text-xl font-weight-semibold">
                {{ stats.totalUsers }}
              </h3>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card>
          <v-card-text class="d-flex align-center">
            <v-avatar size="44" color="success" rounded class="elevation-1">
              <v-icon dark color="white">
                mdi-book-open-page-variant
              </v-icon>
            </v-avatar>
            <div class="ms-3">
              <p class="text-xs mb-0">
                总课程数
              </p>
              <h3 class="text-xl font-weight-semibold">
                {{ stats.totalCourses }}
              </h3>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card>
          <v-card-text class="d-flex align-center">
            <v-avatar size="44" color="info" rounded class="elevation-1">
              <v-icon dark color="white">
                mdi-chart-line
              </v-icon>
            </v-avatar>
            <div class="ms-3">
              <p class="text-xs mb-0">
                今日活跃用户
              </p>
              <h3 class="text-xl font-weight-semibold">
                {{ stats.activeUsersToday }}
              </h3>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card>
          <v-card-text class="d-flex align-center">
            <v-avatar size="44" color="warning" rounded class="elevation-1">
              <v-icon dark color="white">
                mdi-currency-usd
              </v-icon>
            </v-avatar>
            <div class="ms-3">
              <p class="text-xs mb-0">
                今日收入
              </p>
              <h3 class="text-xl font-weight-semibold">
                ¥{{ stats.revenueToday }}
              </h3>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title class="d-flex align-center justify-space-between">
            <span>用户增长趋势</span>
            <v-select
              v-model="userGrowthPeriod"
              :items="periodOptions"
              label="时间范围"
              dense
              outlined
              hide-details
              style="max-width: 150px;"
            ></v-select>
          </v-card-title>
          <v-card-text>
            <canvas id="userGrowthChart" height="100"></canvas>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>热门课程</v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item
                v-for="(course, index) in popularCourses"
                :key="course.id"
                two-line
              >
                <v-list-item-content>
                  <v-list-item-title>{{ course.title }}</v-list-item-title>
                  <v-list-item-subtitle>{{ course.enrollments }} 人报名</v-list-item-subtitle>
                </v-list-item-content>
                <v-list-item-action>
                  <v-chip :color="index < 3 ? 'primary' : 'secondary'" small>
                    #{{ index + 1 }}
                  </v-chip>
                </v-list-item-action>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>用户分布</v-card-title>
          <v-card-text>
            <canvas id="userDistributionChart" height="100"></canvas>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>课程分类统计</v-card-title>
          <v-card-text>
            <canvas id="categoryStatsChart" height="100"></canvas>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import Chart from 'chart.js/auto'

export default {
  name: 'AdminDashboard',
  data() {
    return {
      stats: {
        totalUsers: 0,
        totalCourses: 0,
        activeUsersToday: 0,
        revenueToday: 0
      },
      userGrowthPeriod: 'week',
      periodOptions: [
        { text: '最近7天', value: 'week' },
        { text: '最近30天', value: 'month' },
        { text: '最近90天', value: 'quarter' }
      ],
      popularCourses: [],
      userGrowthChart: null,
      userDistributionChart: null,
      categoryStatsChart: null
    }
  },
  watch: {
    userGrowthPeriod() {
      this.fetchDashboardData()
    }
  },
  mounted() {
    this.fetchDashboardData()
  },
  methods: {
    ...mapActions({
      fetchAdminStats: 'admin/fetchStats',
      fetchPopularCourses: 'admin/fetchPopularCourses',
      fetchUserGrowthData: 'admin/fetchUserGrowthData',
      fetchUserDistributionData: 'admin/fetchUserDistributionData',
      fetchCategoryStatsData: 'admin/fetchCategoryStatsData'
    }),
    async fetchDashboardData() {
      try {
        // 获取统计数据
        const stats = await this.fetchAdminStats()
        this.stats = stats
        
        // 获取热门课程
        this.popularCourses = await this.fetchPopularCourses()
        
        // 获取用户增长数据
        const userGrowthData = await this.fetchUserGrowthData(this.userGrowthPeriod)
        this.renderUserGrowthChart(userGrowthData)
        
        // 获取用户分布数据
        const userDistributionData = await this.fetchUserDistributionData()
        this.renderUserDistributionChart(userDistributionData)
        
        // 获取课程分类统计数据
        const categoryStatsData = await this.fetchCategoryStatsData()
        this.renderCategoryStatsChart(categoryStatsData)
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '获取数据失败',
          color: 'error'
        })
      }
    },
    renderUserGrowthChart(data) {
      if (this.userGrowthChart) {
        this.userGrowthChart.destroy()
      }
      
      const ctx = document.getElementById('userGrowthChart').getContext('2d')
      this.userGrowthChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.labels,
          datasets: [{
            label: '新增用户',
            data: data.newUsers,
            borderColor: '#4e73df',
            backgroundColor: 'rgba(78, 115, 223, 0.05)',
            tension: 0.3,
            fill: true
          }, {
            label: '活跃用户',
            data: data.activeUsers,
            borderColor: '#1cc88a',
            backgroundColor: 'rgba(28, 200, 138, 0.05)',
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
          }
        }
      })
    },
    renderUserDistributionChart(data) {
      if (this.userDistributionChart) {
        this.userDistributionChart.destroy()
      }
      
      const ctx = document.getElementById('userDistributionChart').getContext('2d')
      this.userDistributionChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: data.labels,
          datasets: [{
            data: data.values,
            backgroundColor: [
              '#4e73df',
              '#1cc88a',
              '#36b9cc',
              '#f6c23e',
              '#e74a3b'
            ]
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      })
    },
    renderCategoryStatsChart(data) {
      if (this.categoryStatsChart) {
        this.categoryStatsChart.destroy()
      }
      
      const ctx = document.getElementById('categoryStatsChart').getContext('2d')
      this.categoryStatsChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: data.labels,
          datasets: [{
            label: '课程数量',
            data: data.courseCounts,
            backgroundColor: '#4e73df'
          }, {
            label: '报名人数',
            data: data.enrollmentCounts,
            backgroundColor: '#1cc88a'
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
  beforeDestroy() {
    if (this.userGrowthChart) {
      this.userGrowthChart.destroy()
    }
    if (this.userDistributionChart) {
      this.userDistributionChart.destroy()
    }
    if (this.categoryStatsChart) {
      this.categoryStatsChart.destroy()
    }
  }
}
</script>
