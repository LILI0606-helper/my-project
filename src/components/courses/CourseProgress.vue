<template>
    <div class="course-progress">
      <div class="progress-header">
        <h4>学习进度</h4>
        <div class="progress-stats">
          <div class="stat-item">
            <div class="stat-value">{{ progress }}%</div>
            <div class="stat-label">完成度</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ completedChapters }}/{{ totalChapters }}</div>
            <div class="stat-label">章节</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ studyTime }}小时</div>
            <div class="stat-label">学习时长</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ studyDays }}天</div>
            <div class="stat-label">学习天数</div>
          </div>
        </div>
      </div>
      
      <div class="progress-bar-container">
        <div class="progress">
          <div class="progress-bar" role="progressbar" :style="{ width: progress + '%' }" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100"></div>
        </div>
      </div>
      
      <div class="progress-details">
        <h5>章节进度</h5>
        <div class="chapter-progress-list">
          <div class="chapter-progress-item" v-for="(chapter, index) in chapters" :key="chapter.id">
            <div class="chapter-info">
              <div class="chapter-number">{{ index + 1 }}</div>
              <div class="chapter-title">{{ chapter.title }}</div>
            </div>
            <div class="chapter-progress-bar">
              <div class="progress">
                <div class="progress-bar" :class="getProgressBarClass(chapter.progress)" role="progressbar" :style="{ width: chapter.progress + '%' }" :aria-valuenow="chapter.progress" aria-valuemin="0" aria-valuemax="100">{{ chapter.progress }}%</div>
              </div>
            </div>
            <div class="chapter-status">
              <span class="badge bg-success" v-if="chapter.progress === 100">已完成</span>
              <span class="badge bg-primary" v-else-if="chapter.progress > 0">进行中</span>
              <span class="badge bg-secondary" v-else>未开始</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="progress-chart">
        <h5>学习趋势</h5>
        <div class="chart-container">
          <canvas id="studyTrendChart"></canvas>
        </div>
      </div>
      
      <div class="progress-achievements">
        <h5>学习成就</h5>
        <div class="achievement-list">
          <div class="achievement-item" v-for="achievement in achievements" :key="achievement.id">
            <div class="achievement-icon" :class="{ 'unlocked': achievement.unlocked }">
              <i :class="achievement.icon"></i>
            </div>
            <div class="achievement-info">
              <div class="achievement-title">{{ achievement.title }}</div>
              <div class="achievement-description">{{ achievement.description }}</div>
            </div>
            <div class="achievement-status">
              <span class="badge bg-success" v-if="achievement.unlocked">已获得</span>
              <span class="badge bg-secondary" v-else>未获得</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Chart from 'chart.js/auto'
  
  export default {
    name: 'CourseProgress',
    props: {
      progress: {
        type: Number,
        default: 0
      },
      chapters: {
        type: Array,
        default: () => []
      },
      studyTime: {
        type: Number,
        default: 0
      },
      studyDays: {
        type: Number,
        default: 0
      },
      studyData: {
        type: Array,
        default: () => []
      },
      achievements: {
        type: Array,
        default: () => []
      }
    },
    computed: {
      completedChapters() {
        return this.chapters.filter(chapter => chapter.progress === 100).length
      },
      totalChapters() {
        return this.chapters.length
      }
    },
    methods: {
      getProgressBarClass(progress) {
        if (progress === 100) {
          return 'bg-success'
        } else if (progress >= 50) {
          return 'bg-primary'
        } else if (progress > 0) {
          return 'bg-warning'
        } else {
          return 'bg-secondary'
        }
      },
      initChart() {
        const ctx = document.getElementById('studyTrendChart').getContext('2d')
        
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: this.studyData.map(item => item.date),
            datasets: [{
              label: '学习时长（分钟）',
              data: this.studyData.map(item => item.minutes),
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
      }
    },
    mounted() {
      this.$nextTick(() => {
        this.initChart()
      })
    }
  }
  </script>
  
  <style scoped>
  .course-progress {
    background-color: #fff;
    border-radius: 0.35rem;
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
    padding: 1.5rem;
  }
  
  .progress-header {
    margin-bottom: 1.5rem;
  }
  
  .progress-header h4 {
    font-weight: 600;
    margin-bottom: 1rem;
    color: #333;
  }
  
  .progress-stats {
    display: flex;
    justify-content: space-between;
  }
  
  .stat-item {
    text-align: center;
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
  
  .progress-bar-container {
    margin-bottom: 2rem;
  }
  
  .progress {
    height: 0.75rem;
    background-color: #eaecf4;
    border-radius: 0.35rem;
  }
  
  .progress-bar {
    border-radius: 0.35rem;
    font-weight: 600;
  }
  
  .progress-details h5 {
    font-weight: 600;
    margin-bottom: 1rem;
    color: #333;
  }
  
  .chapter-progress-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
  }
  
  .chapter-progress-item {
    display: flex;
    align-items: center;
    padding: 0.75rem;
    background-color: #f8f9fc;
    border-radius: 0.35rem;
  }
  
  .chapter-info {
    display: flex;
    align-items: center;
    width: 200px;
  }
  
  .chapter-number {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: #4e73df;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    margin-right: 1rem;
  }
  
  .chapter-title {
    font-weight: 500;
  }
  
  .chapter-progress-bar {
    flex-grow: 1;
    margin: 0 1rem;
  }
  
  .chapter-status {
    width: 80px;
    text-align: center;
  }
  
  .progress-chart {
    margin-bottom: 2rem;
  }
  
  .progress-chart h5 {
    font-weight: 600;
    margin-bottom: 1rem;
    color: #333;
  }
  
  .chart-container {
    height: 200px;
  }
  
  .progress-achievements h5 {
    font-weight: 600;
    margin-bottom: 1rem;
    color: #333;
  }
  
  .achievement-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .achievement-item {
    display: flex;
    align-items: center;
    padding: 0.75rem;
    background-color: #f8f9fc;
    border-radius: 0.35rem;
  }
  
  .achievement-icon {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: #eaecf4;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 1rem;
    color: #6c757d;
    font-size: 1.5rem;
  }
  
  .achievement-icon.unlocked {
    background-color: #4e73df;
    color: white;
  }
  
  .achievement-info {
    flex-grow: 1;
  }
  
  .achievement-title {
    font-weight: 500;
    margin-bottom: 0.25rem;
  }
  
  .achievement-description {
    font-size: 0.9rem;
    color: #6c757d;
  }
  
  .achievement-status {
    width: 80px;
    text-align: center;
  }
  </style>
  