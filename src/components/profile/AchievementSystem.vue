<template>
    <div class="achievement-system">
      <div class="achievement-stats">
        <div class="row text-center">
          <div class="col-md-3 col-6 mb-3">
            <div class="stat-card">
              <div class="stat-value">{{ achievements.filter(a => a.unlocked).length }}</div>
              <div class="stat-label">已获得成就</div>
            </div>
          </div>
          <div class="col-md-3 col-6 mb-3">
            <div class="stat-card">
              <div class="stat-value">{{ totalPoints }}</div>
              <div class="stat-label">成就积分</div>
            </div>
          </div>
          <div class="col-md-3 col-6 mb-3">
            <div class="stat-card">
              <div class="stat-value">{{ nextAchievement ? nextAchievement.progress : 0 }}%</div>
              <div class="stat-label">下一成就进度</div>
            </div>
          </div>
          <div class="col-md-3 col-6 mb-3">
            <div class="stat-card">
              <div class="stat-value">{{ achievements.length }}</div>
              <div class="stat-label">总成就数</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="achievement-categories">
        <h5 class="mb-3">成就分类</h5>
        <div class="row">
          <div class="col-md-3 col-6 mb-3" v-for="category in categories" :key="category.id">
            <div class="category-card" :class="{ active: activeCategory === category.id }" @click="activeCategory = category.id">
              <div class="category-icon" :style="{ backgroundColor: category.color }">
                <i :class="category.icon"></i>
              </div>
              <div class="category-name">{{ category.name }}</div>
              <div class="category-count">{{ getCategoryCount(category.id) }}/{{ achievements.length }}</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="achievement-list">
        <h5 class="mb-3">{{ categories.find(c => c.id === activeCategory)?.name || '全部' }}成就</h5>
        <div class="row">
          <div class="col-md-4 col-6 mb-4" v-for="achievement in filteredAchievements" :key="achievement.id">
            <div class="achievement-card" :class="{ unlocked: achievement.unlocked }">
              <div class="achievement-icon" :style="{ backgroundColor: achievement.unlocked ? achievement.color : '#eaecf4' }">
                <i :class="achievement.icon" :style="{ color: achievement.unlocked ? 'white' : '#6c757d' }"></i>
              </div>
              <div class="achievement-content">
                <div class="achievement-title">{{ achievement.title }}</div>
                <div class="achievement-description">{{ achievement.description }}</div>
                <div class="achievement-progress" v-if="!achievement.unlocked">
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" :style="{ width: achievement.progress + '%' }" :aria-valuenow="achievement.progress" aria-valuemin="0" aria-valuemax="100"></div>
                  </div>
                  <div class="progress-text">{{ achievement.progress }}%</div>
                </div>
                <div class="achievement-reward" v-if="achievement.unlocked">
                  <i class="bi bi-award"></i> {{ achievement.points }}积分
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 成就详情模态框 -->
      <div class="modal fade" id="achievementDetailModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">成就详情</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body" v-if="selectedAchievement">
              <div class="text-center mb-4">
                <div class="achievement-icon-large" :style="{ backgroundColor: selectedAchievement.unlocked ? selectedAchievement.color : '#eaecf4' }">
                  <i :class="selectedAchievement.icon" :style="{ color: selectedAchievement.unlocked ? 'white' : '#6c757d' }"></i>
                </div>
                <h4>{{ selectedAchievement.title }}</h4>
                <div class="badge" :class="{ 'bg-success': selectedAchievement.unlocked, 'bg-secondary': !selectedAchievement.unlocked }">
                  {{ selectedAchievement.unlocked ? '已获得' : '未获得' }}
                </div>
              </div>
              
              <div class="achievement-detail-content">
                <h6>成就描述</h6>
                <p>{{ selectedAchievement.description }}</p>
                
                <h6 v-if="!selectedAchievement.unlocked">获得条件</h6>
                <p v-if="!selectedAchievement.unlocked">{{ selectedAchievement.requirement }}</p>
                
                <h6 v-if="selectedAchievement.unlocked">获得时间</h6>
                <p v-if="selectedAchievement.unlocked">{{ formatDate(selectedAchievement.unlockTime) }}</p>
                
                <h6>奖励</h6>
                <p>{{ selectedAchievement.points }}积分</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapGetters } from 'vuex'
  import { Modal } from 'bootstrap'
  
  export default {
    name: 'AchievementSystem',
    props: {
      achievements: {
        type: Array,
        required: true
      }
    },
    data() {
      return {
        activeCategory: 'all',
        categories: [
          { id: 'all', name: '全部', icon: 'bi bi-grid-3x3-gap', color: '#4e73df' },
          { id: 'learning', name: '学习', icon: 'bi bi-book', color: '#1cc88a' },
          { id: 'social', name: '社交', icon: 'bi bi-people', color: '#36b9cc' },
          { id: 'special', name: '特殊', icon: 'bi bi-star', color: '#f6c23e' }
        ],
        selectedAchievement: null,
        achievementDetailModal: null
      }
    },
    computed: {
      ...mapGetters('auth', ['user']),
      filteredAchievements() {
        if (this.activeCategory === 'all') {
          return this.achievements
        }
        return this.achievements.filter(achievement => achievement.category === this.activeCategory)
      },
      totalPoints() {
        return this.achievements
          .filter(achievement => achievement.unlocked)
          .reduce((total, achievement) => total + achievement.points, 0)
      },
      nextAchievement() {
        return this.achievements
          .filter(achievement => !achievement.unlocked)
          .sort((a, b) => b.progress - a.progress)[0]
      }
    },
    methods: {
      getCategoryCount(categoryId) {
        if (categoryId === 'all') {
          return this.achievements.length
        }
        return this.achievements.filter(achievement => achievement.category === categoryId).length
      },
      formatDate(date) {
        if (!date) return ''
        
        const d = new Date(date)
        return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
      },
      showAchievementDetail(achievement) {
        this.selectedAchievement = achievement
        this.achievementDetailModal.show()
      }
    },
    mounted() {
      // 初始化模态框
      this.achievementDetailModal = new Modal(document.getElementById('achievementDetailModal'))
    }
  }
  </script>
  
  <style scoped>
  .achievement-system .stat-card {
    background-color: #f8f9fc;
    border-radius: 0.35rem;
    padding: 1rem;
    transition: transform 0.3s ease;
  }
  
  .achievement-system .stat-card:hover {
    transform: translateY(-5px);
  }
  
  .achievement-system .stat-value {
    font-size: 1.5rem;
    font-weight: 600;
    color: #4e73df;
  }
  
  .achievement-system .stat-label {
    font-size: 0.9rem;
    color: #6c757d;
  }
  
  .achievement-categories {
    margin-bottom: 2rem;
  }
  
  .category-card {
    background-color: #f8f9fc;
    border-radius: 0.35rem;
    padding: 1rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .category-card:hover {
    transform: translateY(-5px);
  }
  
  .category-card.active {
    background-color: #e9ecef;
  }
  
  .category-icon {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 0.5rem;
    font-size: 1.5rem;
    color: white;
  }
  
  .category-name {
    font-weight: 500;
    margin-bottom: 0.25rem;
  }
  
  .category-count {
    font-size: 0.85rem;
    color: #6c757d;
  }
  
  .achievement-card {
    background-color: #fff;
    border-radius: 0.35rem;
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
    overflow: hidden;
    transition: transform 0.3s ease;
    height: 100%;
  }
  
  .achievement-card:hover {
    transform: translateY(-5px);
  }
  
  .achievement-card.unlocked {
    border: 1px solid #4e73df;
  }
  
  .achievement-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 1rem auto;
    font-size: 1.8rem;
  }
  
  .achievement-content {
    padding: 0 1rem 1rem;
    text-align: center;
  }
  
  .achievement-title {
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .achievement-description {
    font-size: 0.9rem;
    color: #6c757d;
    margin-bottom: 1rem;
  }
  
  .achievement-progress {
    margin-bottom: 0.5rem;
  }
  
  .progress {
    height: 0.5rem;
    background-color: #eaecf4;
    border-radius: 0.35rem;
  }
  
  .progress-bar {
    background-color: #4e73df;
    border-radius: 0.35rem;
  }
  
  .progress-text {
    font-size: 0.8rem;
    color: #6c757d;
  }
  
  .achievement-reward {
    font-size: 0.9rem;
    color: #1cc88a;
  }
  
  .achievement-icon-large {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    font-size: 2.5rem;
  }
  
  .achievement-detail-content h6 {
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #333;
  }
  
  .achievement-detail-content p {
    margin-bottom: 1rem;
  }
  </style>
  