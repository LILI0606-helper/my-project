<template>
    <div class="course-card" @click="handleClick">
      <div class="course-image">
        <img :src="course.image || defaultImage" :alt="course.title">
        <div class="course-badge" v-if="course.badge">{{ course.badge }}</div>
      </div>
      <div class="course-content">
        <h5 class="course-title">{{ course.title }}</h5>
        <p class="course-description">{{ course.description }}</p>
        <div class="course-meta">
          <div class="course-instructor">
            <Avatar :src="course.instructorAvatar" :alt="course.instructor" size="sm" />
            <span>{{ course.instructor }}</span>
          </div>
          <div class="course-stats">
            <span><i class="bi bi-people"></i> {{ course.studentCount || 0 }}</span>
            <span><i class="bi bi-star-fill text-warning"></i> {{ course.rating || 0 }}</span>
          </div>
        </div>
        <div class="course-progress" v-if="showProgress && course.progress !== undefined">
          <div class="d-flex justify-content-between mb-1">
            <span>学习进度</span>
            <span>{{ course.progress }}%</span>
          </div>
          <div class="progress">
            <div class="progress-bar" role="progressbar" :style="{ width: course.progress + '%' }" :aria-valuenow="course.progress" aria-valuemin="0" aria-valuemax="100"></div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Avatar from '@/components/common/Avatar.vue'
  
  export default {
    name: 'CourseCard',
    components: {
      Avatar
    },
    props: {
      course: {
        type: Object,
        required: true
      },
      showProgress: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        defaultImage: 'https://picsum.photos/seed/course/400/200.jpg'
      }
    },
    methods: {
      handleClick() {
        this.$emit('click', this.course)
      }
    }
  }
  </script>
  
  <style scoped>
  .course-card {
    border-radius: 0.35rem;
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
    overflow: hidden;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    cursor: pointer;
    background-color: #fff;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  
  .course-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 0.25rem 2rem 0 rgba(58, 59, 69, 0.2);
  }
  
  .course-image {
    position: relative;
    height: 180px;
    overflow: hidden;
  }
  
  .course-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  .course-card:hover .course-image img {
    transform: scale(1.05);
  }
  
  .course-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    padding: 0.25rem 0.5rem;
    background-color: #4e73df;
    color: white;
    border-radius: 0.25rem;
    font-size: 0.75rem;
    font-weight: 600;
  }
  
  .course-content {
    padding: 1.25rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
  }
  
  .course-title {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #333;
  }
  
  .course-description {
    color: #6c757d;
    font-size: 0.9rem;
    margin-bottom: 1rem;
    flex-grow: 1;
    display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  }
  
  .course-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }
  
  .course-instructor {
    display: flex;
    align-items: center;
    font-size: 0.85rem;
    color: #6c757d;
  }
  
  .course-instructor span {
    margin-left: 0.5rem;
  }
  
  .course-stats {
    display: flex;
    gap: 1rem;
    font-size: 0.85rem;
    color: #6c757d;
  }
  
  .course-stats i {
    margin-right: 0.25rem;
  }
  
  .course-progress {
    margin-top: auto;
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
  </style>
  