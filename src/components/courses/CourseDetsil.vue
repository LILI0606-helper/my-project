<template>
    <div class="course-detail">
      <div class="row">
        <div class="col-md-8">
          <div class="course-header">
            <div class="course-image">
              <img :src="course.image || defaultImage" :alt="course.title">
              <div class="course-badge" v-if="course.badge">{{ course.badge }}</div>
            </div>
            <div class="course-info">
              <h1 class="course-title">{{ course.title }}</h1>
              <div class="course-meta">
                <div class="course-instructor">
                  <Avatar :src="course.instructorAvatar" :alt="course.instructor" />
                  <div>
                    <div class="instructor-name">{{ course.instructor }}</div>
                    <div class="instructor-title">{{ course.instructorTitle }}</div>
                  </div>
                </div>
                <div class="course-stats">
                  <div class="stat-item">
                    <i class="bi bi-people"></i>
                    <span>{{ course.studentCount || 0 }}人学习</span>
                  </div>
                  <div class="stat-item">
                    <i class="bi bi-star-fill text-warning"></i>
                    <span>{{ course.rating || 0 }}</span>
                  </div>
                  <div class="stat-item">
                    <i class="bi bi-clock"></i>
                    <span>{{ course.duration || 0 }}小时</span>
                  </div>
                </div>
              </div>
              <div class="course-actions">
                <button class="btn btn-primary btn-lg" @click="enrollCourse" v-if="!isEnrolled">
                  <i class="bi bi-plus-circle"></i> 加入学习
                </button>
                <button class="btn btn-outline-primary btn-lg" @click="continueLearning" v-else-if="progress < 100">
                  <i class="bi bi-play-circle"></i> 继续学习
                </button>
                <button class="btn btn-success btn-lg" v-else>
                  <i class="bi bi-check-circle"></i> 已完成
                </button>
                <button class="btn btn-outline-secondary btn-lg ms-2" @click="toggleFavorite">
                  <i :class="isFavorite ? 'bi bi-heart-fill text-danger' : 'bi bi-heart'"></i>
                  {{ isFavorite ? '已收藏' : '收藏' }}
                </button>
              </div>
            </div>
          </div>
  
          <div class="course-tabs">
            <ul class="nav nav-tabs" id="courseTab" role="tablist">
              <li class="nav-item" role="presentation">
                <button class="nav-link active" id="overview-tab" data-bs-toggle="tab" data-bs-target="#overview" type="button" role="tab" aria-controls="overview" aria-selected="true">课程概述</button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" id="content-tab" data-bs-toggle="tab" data-bs-target="#content" type="button" role="tab" aria-controls="content" aria-selected="false">课程内容</button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" id="reviews-tab" data-bs-toggle="tab" data-bs-target="#reviews" type="button" role="tab" aria-controls="reviews" aria-selected="false">课程评价</button>
              </li>
              <li class="nav-item" role="presentation">
                <button class="nav-link" id="qa-tab" data-bs-toggle="tab" data-bs-target="#qa" type="button" role="tab" aria-controls="qa" aria-selected="false">问答</button>
              </li>
            </ul>
            <div class="tab-content" id="courseTabContent">
              <div class="tab-pane fade show active" id="overview" role="tabpanel" aria-labelledby="overview-tab">
                <div class="course-overview">
                  <h5>课程介绍</h5>
                  <p>{{ course.description }}</p>
                  
                  <h5 class="mt-4">课程目标</h5>
                  <ul>
                    <li v-for="(goal, index) in course.goals" :key="index">{{ goal }}</li>
                  </ul>
                  
                  <h5 class="mt-4">适合人群</h5>
                  <ul>
                    <li v-for="(audience, index) in course.audience" :key="index">{{ audience }}</li>
                  </ul>
                  
                  <h5 class="mt-4">课程标签</h5>
                  <div class="course-tags">
                    <span class="badge bg-secondary me-1" v-for="(tag, index) in course.tags" :key="index">{{ tag }}</span>
                  </div>
                </div>
              </div>
              <div class="tab-pane fade" id="content" role="tabpanel" aria-labelledby="content-tab">
                <CourseContent :chapters="course.chapters" :progress="progress" @chapter-click="handleChapterClick" />
              </div>
              <div class="tab-pane fade" id="reviews" role="tabpanel" aria-labelledby="reviews-tab">
                <CourseReviews :course-id="course.id" :reviews="course.reviews" />
              </div>
              <div class="tab-pane fade" id="qa" role="tabpanel" aria-labelledby="qa-tab">
                <CourseQA :course-id="course.id" />
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-4">
          <div class="course-sidebar">
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">学习进度</h5>
              </div>
              <div class="card-body">
                <div class="progress-circle" :style="{ '--progress': progress + '%' }">
                  <div class="progress-text">{{ progress }}%</div>
                </div>
                <div class="progress-details mt-3">
                  <div class="d-flex justify-content-between mb-1">
                    <span>已完成章节</span>
                    <span>{{ completedChapters }}/{{ totalChapters }}</span>
                  </div>
                  <div class="d-flex justify-content-between mb-1">
                    <span>学习时长</span>
                    <span>{{ studyTime }}小时</span>
                  </div>
                  <div class="d-flex justify-content-between">
                    <span>最后学习</span>
                    <span>{{ lastStudyTime || '从未学习' }}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">推荐课程</h5>
              </div>
              <div class="card-body">
                <div class="recommended-courses">
                  <div class="recommended-course" v-for="recommendedCourse in recommendedCourses" :key="recommendedCourse.id" @click="navigateToCourse(recommendedCourse.id)">
                    <div class="recommended-course-image">
                      <img :src="recommendedCourse.image || defaultImage" :alt="recommendedCourse.title">
                    </div>
                    <div class="recommended-course-info">
                      <h6>{{ recommendedCourse.title }}</h6>
                      <div class="recommended-course-meta">
                        <span><i class="bi bi-star-fill text-warning"></i> {{ recommendedCourse.rating || 0 }}</span>
                        <span><i class="bi bi-people"></i> {{ recommendedCourse.studentCount || 0 }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="card">
              <div class="card-header">
                <h5 class="mb-0">课程信息</h5>
              </div>
              <div class="card-body">
                <div class="course-info-list">
                  <div class="course-info-item">
                    <i class="bi bi-calendar3"></i>
                    <span>更新时间：{{ formatDate(course.updateTime) }}</span>
                  </div>
                  <div class="course-info-item">
                    <i class="bi bi-clock-history"></i>
                    <span>有效期：永久有效</span>
                  </div>
                  <div class="course-info-item">
                    <i class="bi bi-certificate"></i>
                    <span>完成可获得证书</span>
                  </div>
                  <div class="course-info-item">
                    <i class="bi bi-globe"></i>
                    <span>语言：中文</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Avatar from '@/components/common/Avatar.vue'
  import CourseContent from './CourseContent.vue'
  import CourseReviews from './CourseReviews.vue'
  import CourseQA from './CourseQA.vue'
  
  export default {
    name: 'CourseDetail',
    components: {
      Avatar,
      CourseContent,
      CourseReviews,
      CourseQA
    },
    props: {
      course: {
        type: Object,
        required: true
      },
      isEnrolled: {
        type: Boolean,
        default: false
      },
      progress: {
        type: Number,
        default: 0
      },
      isFavorite: {
        type: Boolean,
        default: false
      },
      studyTime: {
        type: Number,
        default: 0
      },
      lastStudyTime: {
        type: String,
        default: ''
      },
      recommendedCourses: {
        type: Array,
        default: () => []
      }
    },
    data() {
      return {
        defaultImage: 'https://picsum.photos/seed/course/800/400.jpg'
      }
    },
    computed: {
      completedChapters() {
        if (!this.course.chapters) return 0
        return this.course.chapters.filter(chapter => chapter.completed).length
      },
      totalChapters() {
        if (!this.course.chapters) return 0
        return this.course.chapters.length
      }
    },
    methods: {
      enrollCourse() {
        this.$emit('enroll')
      },
      continueLearning() {
        this.$emit('continue-learning')
      },
      toggleFavorite() {
        this.$emit('toggle-favorite')
      },
      handleChapterClick(chapter) {
        this.$emit('chapter-click', chapter)
      },
      navigateToCourse(courseId) {
        this.$router.push(`/courses/${courseId}`)
      },
      formatDate(date) {
        if (!date) return ''
        
        const d = new Date(date)
        return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
      }
    }
  }
  </script>
  
  <style scoped>
  .course-header {
    margin-bottom: 2rem;
  }
  
  .course-image {
    position: relative;
    height: 300px;
    overflow: hidden;
    border-radius: 0.35rem;
  }
  
  .course-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .course-badge {
    position: absolute;
    top: 20px;
    right: 20px;
    padding: 0.5rem 1rem;
    background-color: #4e73df;
    color: white;
    border-radius: 0.25rem;
    font-size: 0.9rem;
    font-weight: 600;
  }
  
  .course-info {
    padding: 1.5rem 0;
  }
  
  .course-title {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: #333;
  }
  
  .course-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .course-instructor {
    display: flex;
    align-items: center;
  }
  
  .instructor-name {
    font-weight: 600;
    margin-left: 0.75rem;
  }
  
  .instructor-title {
    color: #6c757d;
    font-size: 0.9rem;
    margin-left: 0.75rem;
  }
  
  .course-stats {
    display: flex;
    gap: 1.5rem;
  }
  
  .stat-item {
    display: flex;
    align-items: center;
    color: #6c757d;
  }
  
  .stat-item i {
    margin-right: 0.5rem;
  }
  
  .course-actions {
    display: flex;
    gap: 1rem;
  }
  
  .course-tabs {
    margin-bottom: 2rem;
  }
  
  .course-overview h5 {
    font-weight: 600;
    margin-bottom: 1rem;
    color: #333;
  }
  
  .course-overview ul {
    padding-left: 1.5rem;
  }
  
  .course-overview li {
    margin-bottom: 0.5rem;
  }
  
  .course-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .progress-circle {
    position: relative;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: conic-gradient(#4e73df var(--progress), #eaecf4 var(--progress));
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }
  
  .progress-circle::before {
    content: '';
    position: absolute;
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background-color: white;
  }
  
  .progress-text {
    position: relative;
    font-weight: 600;
    font-size: 1.2rem;
    z-index: 1;
  }
  
  .progress-details {
    font-size: 0.9rem;
  }
  
  .progress-details .d-flex {
    margin-bottom: 0.5rem;
  }
  
  .recommended-courses {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .recommended-course {
    display: flex;
    align-items: center;
    padding: 0.75rem;
    border-radius: 0.35rem;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  
  .recommended-course:hover {
    background-color: #f8f9fc;
  }
  
  .recommended-course-image {
    width: 60px;
    height: 60px;
    border-radius: 0.35rem;
    overflow: hidden;
    margin-right: 1rem;
  }
  
  .recommended-course-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .recommended-course-info {
    flex-grow: 1;
  }
  
  .recommended-course-info h6 {
    font-size: 0.9rem;
    margin-bottom: 0.25rem;
  }
  
  .recommended-course-meta {
    display: flex;
    gap: 1rem;
    font-size: 0.8rem;
    color: #6c757d;
  }
  
  .course-info-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .course-info-item {
    display: flex;
    align-items: center;
    color: #6c757d;
  }
  
  .course-info-item i {
    margin-right: 0.75rem;
    color: #4e73df;
  }
  </style>
  