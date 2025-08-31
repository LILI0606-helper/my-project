<template>
  <div>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title class="d-flex align-center justify-space-between">
            <span>数据报表</span>
            <div>
              <v-select
                v-model="reportPeriod"
                :items="periodOptions"
                label="时间范围"
                dense
                outlined
                hide-details
                style="max-width: 150px; margin-right: 10px;"
              ></v-select>
              <v-btn color="primary" @click="exportReport">
                <v-icon left>mdi-download</v-icon>
                导出报表
              </v-btn>
            </div>
          </v-card-title>
          
          <v-card-text>
            <v-tabs v-model="activeTab" grow>
              <v-tab>用户统计</v-tab>
              <v-tab>课程统计</v-tab>
              <v-tab>收入统计</v-tab>
              <v-tab>学习统计</v-tab>
            </v-tabs>
            
            <v-tabs-items v-model="activeTab">
              <!-- 用户统计 -->
              <v-tab-item>
                <v-row class="mt-4">
                  <v-col cols="12" md="8">
                    <v-card>
                      <v-card-title>用户增长趋势</v-card-title>
                      <v-card-text>
                        <canvas id="userGrowthChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  
                  <v-col cols="12" md="4">
                    <v-card>
                      <v-card-title>用户分布</v-card-title>
                      <v-card-text>
                        <canvas id="userDistributionChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
                
                <v-row class="mt-4">
                  <v-col cols="12">
                    <v-card>
                      <v-card-title>用户活跃度</v-card-title>
                      <v-card-text>
                        <canvas id="userActivityChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
              
              <!-- 课程统计 -->
              <v-tab-item>
                <v-row class="mt-4">
                  <v-col cols="12" md="8">
                    <v-card>
                      <v-card-title>课程发布趋势</v-card-title>
                      <v-card-text>
                        <canvas id="coursePublishingChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  
                  <v-col cols="12" md="4">
                    <v-card>
                      <v-card-title>课程分类统计</v-card-title>
                      <v-card-text>
                        <canvas id="courseCategoryChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
                
                <v-row class="mt-4">
                  <v-col cols="12">
                    <v-card>
                      <v-card-title>热门课程</v-card-title>
                      <v-card-text>
                        <v-data-table
                          :headers="popularCoursesHeaders"
                          :items="popularCourses"
                          :loading="loading"
                          class="elevation-1"
                        >
                          <template v-slot:item.thumbnail="{ item }">
                            <v-img
                              :src="item.thumbnail || 'https://picsum.photos/seed/course/100/60.jpg'"
                              :alt="item.title"
                              max-width="100"
                              max-height="60"
                              contain
                            ></v-img>
                          </template>
                          
                          <template v-slot:item.enrollments="{ item }">
                            {{ item.enrollments || 0 }}
                          </template>
                          
                          <template v-slot:item.completionRate="{ item }">
                            {{ (item.completionRate * 100).toFixed(1) }}%
                          </template>
                        </v-data-table>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
              
              <!-- 收入统计 -->
              <v-tab-item>
                <v-row class="mt-4">
                  <v-col cols="12" md="8">
                    <v-card>
                      <v-card-title>收入趋势</v-card-title>
                      <v-card-text>
                        <canvas id="revenueChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  
                  <v-col cols="12" md="4">
                    <v-card>
                      <v-card-title>收入来源</v-card-title>
                      <v-card-text>
                        <canvas id="revenueSourceChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
                
                <v-row class="mt-4">
                  <v-col cols="12">
                    <v-card>
                      <v-card-title>收入明细</v-card-title>
                      <v-card-text>
                        <v-data-table
                          :headers="revenueDetailsHeaders"
                          :items="revenueDetails"
                          :loading="loading"
                          class="elevation-1"
                        >
                          <template v-slot:item.amount="{ item }">
                            ¥{{ item.amount.toFixed(2) }}
                          </template>
                        </v-data-table>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
              
              <!-- 学习统计 -->
              <v-tab-item>
                <v-row class="mt-4">
                  <v-col cols="12" md="8">
                    <v-card>
                      <v-card-title>学习时长趋势</v-card-title>
                      <v-card-text>
                        <canvas id="studyTimeChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                  
                  <v-col cols="12" md="4">
                    <v-card>
                      <v-card-title>学习时间分布</v-card-title>
                      <v-card-text>
                        <canvas id="studyTimeDistributionChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
                
                <v-row class="mt-4">
                  <v-col cols="12">
                    <v-card>
                      <v-card-title>学习完成率</v-card-title>
                      <v-card-text>
                        <canvas id="completionRateChart" height="100"></canvas>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>
              </v-tab-item>
            </v-tabs-items>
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
  name: 'AdminReports',
  data() {
    return {
      activeTab: 0,
      reportPeriod: 'month',
      periodOptions: [
        { text: '最近7天', value: 'week' },
        { text: '最近30天', value: 'month' },
        { text: '最近90天', value: 'quarter' },
        { text: '最近一年', value: 'year' }
      ],
      loading: false,
      
      // 用户统计相关
      userGrowthChart: null,
      userDistributionChart: null,
      userActivityChart: null,
      
      // 课程统计相关
      coursePublishingChart: null,
      courseCategoryChart: null,
      popularCoursesHeaders: [
        { text: '缩略图', value: 'thumbnail', sortable: false },
        { text: '课程标题', value: 'title' },
        { text: '分类', value: 'category' },
        { text: '报名人数', value: 'enrollments' },
        { text: '完成率', value: 'completionRate' }
      ],
      popularCourses: [],
      
      // 收入统计相关
      revenueChart: null,
      revenueSourceChart: null,
      revenueDetailsHeaders: [
        { text: '日期', value: 'date' },
        { text: '来源', value: 'source' },
        { text: '金额', value: 'amount' },
        { text: '备注', value: 'note' }
      ],
      revenueDetails: [],
      
      // 学习统计相关
      studyTimeChart: null,
      studyTimeDistributionChart: null,
      completionRateChart: null
    }
  },
  watch: {
    activeTab() {
      this.fetchReportData()
    },
    reportPeriod() {
      this.fetchReportData()
    }
  },
  mounted() {
    this.fetchReportData()
  },
  methods: {
    ...mapActions({
      fetchUserGrowthData: 'admin/fetchUserGrowthData',
      fetchUserDistributionData: 'admin/fetchUserDistributionData',
      fetchUserActivityData: 'admin/fetchUserActivityData',
      fetchCoursePublishingData: 'admin/fetchCoursePublishingData',
      fetchCourseCategoryData: 'admin/fetchCourseCategoryData',
      fetchPopularCoursesData: 'admin/fetchPopularCoursesData',
      fetchRevenueData: 'admin/fetchRevenueData',
      fetchRevenueSourceData: 'admin/fetchRevenueSourceData',
      fetchRevenueDetailsData: 'admin/fetchRevenueDetailsData',
      fetchStudyTimeData: 'admin/fetchStudyTimeData',
      fetchStudyTimeDistributionData: 'admin/fetchStudyTimeDistributionData',
      fetchCompletionRateData: 'admin/fetchCompletionRateData',
      exportReportData: 'admin/exportReportData'
    }),
    async fetchReportData() {
      this.loading = true
      
      try {
        switch (this.activeTab) {
          case 0: // 用户统计
            await this.fetchUserStatisticsData()
            break
          case 1: // 课程统计
            await this.fetchCourseStatisticsData()
            break
          case 2: // 收入统计
            await this.fetchRevenueStatisticsData()
            break
          case 3: // 学习统计
            await this.fetchStudyStatisticsData()
            break
        }
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '获取报表数据失败',
          color: 'error'
        })
      } finally {
        this.loading = false
      }
    },
    async fetchUserStatisticsData() {
      // 获取用户增长数据
      const userGrowthData = await this.fetchUserGrowthData(this.reportPeriod)
      this.renderUserGrowthChart(userGrowthData)
      
      // 获取用户分布数据
      const userDistributionData = await this.fetchUserDistributionData()
      this.renderUserDistributionChart(userDistributionData)
      
      // 获取用户活跃度数据
      const userActivityData = await this.fetchUserActivityData(this.reportPeriod)
      this.renderUserActivityChart(userActivityData)
    },
    async fetchCourseStatisticsData() {
      // 获取课程发布数据
      const coursePublishingData = await this.fetchCoursePublishingData(this.reportPeriod)
      this.renderCoursePublishingChart(coursePublishingData)
      
      // 获取课程分类数据
      const courseCategoryData = await this.fetchCourseCategoryData()
      this.renderCourseCategoryChart(courseCategoryData)
      
      // 获取热门课程数据
      this.popularCourses = await this.fetchPopularCoursesData()
    },
    async fetchRevenueStatisticsData() {
      // 获取收入数据
      const revenueData = await this.fetchRevenueData(this.reportPeriod)
      this.renderRevenueChart(revenueData)
      
      // 获取收入来源数据
      const revenueSourceData = await this.fetchRevenueSourceData(this.reportPeriod)
      this.renderRevenueSourceChart(revenueSourceData)
      
      // 获取收入明细数据
      this.revenueDetails = await this.fetchRevenueDetailsData(this.reportPeriod)
    },
    async fetchStudyStatisticsData() {
      // 获取学习时长数据
      const studyTimeData = await this.fetchStudyTimeData(this.reportPeriod)
      this.renderStudyTimeChart(studyTimeData)
      
      // 获取学习时间分布数据
      const studyTimeDistributionData = await this.fetchStudyTimeDistributionData()
      this.renderStudyTimeDistributionChart(studyTimeDistributionData)
      
      // 获取完成率数据
      const completionRateData = await this.fetchCompletionRateData(this.reportPeriod)
      this.renderCompletionRateChart(completionRateData)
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
    renderUserActivityChart(data) {
      if (this.userActivityChart) {
        this.userActivityChart.destroy()
      }
      
      const ctx = document.getElementById('userActivityChart').getContext('2d')
      this.userActivityChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: data.labels,
          datasets: [{
            label: '活跃用户数',
            data: data.activeUsers,
            backgroundColor: '#4e73df'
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
    renderCoursePublishingChart(data) {
      if (this.coursePublishingChart) {
        this.coursePublishingChart.destroy()
      }
      
      const ctx = document.getElementById('coursePublishingChart').getContext('2d')
      this.coursePublishingChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.labels,
          datasets: [{
            label: '发布课程数',
            data: data.courseCount,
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
    renderCourseCategoryChart(data) {
      if (this.courseCategoryChart) {
        this.courseCategoryChart.destroy()
      }
      
      const ctx = document.getElementById('courseCategoryChart').getContext('2d')
      this.courseCategoryChart = new Chart(ctx, {
        type: 'pie',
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
    renderRevenueChart(data) {
      if (this.revenueChart) {
        this.revenueChart.destroy()
      }
      
      const ctx = document.getElementById('revenueChart').getContext('2d')
      this.revenueChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.labels,
          datasets: [{
            label: '收入',
            data: data.revenue,
            borderColor: '#f6c23e',
            backgroundColor: 'rgba(246, 194, 62, 0.05)',
            tension: 0.3,
            fill: true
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
                  return '¥' + value
                }
              }
            }
          }
        }
      })
    },
    renderRevenueSourceChart(data) {
      if (this.revenueSourceChart) {
        this.revenueSourceChart.destroy()
      }
      
      const ctx = document.getElementById('revenueSourceChart').getContext('2d')
      this.revenueSourceChart = new Chart(ctx, {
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
          maintainAspectRatio: false,
          tooltips: {
            callbacks: {
              label: function(tooltipItem, data) {
                const dataset = data.datasets[tooltipItem.datasetIndex]
                const value = dataset.data[tooltipItem.index]
                const label = data.labels[tooltipItem.index]
                return label + ': ¥' + value
              }
            }
          }
        }
      })
    },
    renderStudyTimeChart(data) {
      if (this.studyTimeChart) {
        this.studyTimeChart.destroy()
      }
      
      const ctx = document.getElementById('studyTimeChart').getContext('2d')
      this.studyTimeChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.labels,
          datasets: [{
            label: '平均学习时长(小时)',
            data: data.studyTime,
            borderColor: '#36b9cc',
            backgroundColor: 'rgba(54, 185, 204, 0.05)',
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
    renderStudyTimeDistributionChart(data) {
      if (this.studyTimeDistributionChart) {
        this.studyTimeDistributionChart.destroy()
      }
      
      const ctx = document.getElementById('studyTimeDistributionChart').getContext('2d')
      this.studyTimeDistributionChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: data.labels,
          datasets: [{
            label: '学习人数',
            data: data.userCount,
            backgroundColor: '#36b9cc'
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
    renderCompletionRateChart(data) {
      if (this.completionRateChart) {
        this.completionRateChart.destroy()
      }
      
      const ctx = document.getElementById('completionRateChart').getContext('2d')
      this.completionRateChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.labels,
          datasets: [{
            label: '完成率(%)',
            data: data.completionRates,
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
              beginAtZero: true,
              max: 100,
              ticks: {
                callback: function(value) {
                  return value + '%'
                }
              }
            }
          }
        }
      })
    },
    async exportReport() {
      try {
        const reportType = ['user', 'course', 'revenue', 'study'][this.activeTab]
        const response = await this.exportReportData({
          type: reportType,
          period: this.reportPeriod
        })
        
        // 创建下载链接
        const url = window.URL.createObjectURL(new Blob([response]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `${reportType}_report_${this.reportPeriod}.xlsx`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        this.$store.dispatch('app/showNotification', {
          message: '报表导出成功',
          color: 'success'
        })
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '报表导出失败',
          color: 'error'
        })
      }
    }
  },
  beforeDestroy() {
    // 销毁所有图表实例
    if (this.userGrowthChart) this.userGrowthChart.destroy()
    if (this.userDistributionChart) this.userDistributionChart.destroy()
    if (this.userActivityChart) this.userActivityChart.destroy()
    if (this.coursePublishingChart) this.coursePublishingChart.destroy()
    if (this.courseCategoryChart) this.courseCategoryChart.destroy()
    if (this.revenueChart) this.revenueChart.destroy()
    if (this.revenueSourceChart) this.revenueSourceChart.destroy()
    if (this.studyTimeChart) this.studyTimeChart.destroy()
    if (this.studyTimeDistributionChart) this.studyTimeDistributionChart.destroy()
    if (this.completionRateChart) this.completionRateChart.destroy()
  }
}
</script>
