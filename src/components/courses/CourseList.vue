<template>
    <div class="course-list">
      <div class="row mb-4">
        <div class="col-md-6">
          <div class="input-group">
            <input type="text" class="form-control" placeholder="搜索课程..." v-model="searchQuery">
            <button class="btn btn-outline-secondary" type="button">
              <i class="bi bi-search"></i>
            </button>
          </div>
        </div>
        <div class="col-md-6 text-end">
          <div class="btn-group" role="group">
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeFilter === 'all' }" @click="activeFilter = 'all'">全部</button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeFilter === 'public' }" @click="activeFilter = 'public'">公共课</button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeFilter === 'major' }" @click="activeFilter = 'major'">专业课</button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeFilter === 'elective' }" @click="activeFilter = 'elective'">选修课</button>
          </div>
        </div>
      </div>
  
      <div class="row" v-if="filteredCourses.length > 0">
        <div class="col-md-4 col-lg-3 mb-4" v-for="course in paginatedCourses" :key="course.id">
          <CourseCard 
            :course="course" 
            :show-progress="showProgress" 
            @click="handleCourseClick"
          />
        </div>
      </div>
  
      <div v-else class="empty-courses">
        <div class="text-center py-5">
          <i class="bi bi-book fa-3x text-muted mb-3"></i>
          <h5>暂无课程</h5>
          <p class="text-muted">没有找到符合条件的课程</p>
        </div>
      </div>
  
      <Pagination 
        v-if="filteredCourses.length > itemsPerPage"
        :current-page="currentPage"
        :total-pages="totalPages"
        @page-changed="handlePageChange"
      />
    </div>
  </template>
  
  <script>
  import CourseCard from './CourseCard.vue'
  import Pagination from '@/components/common/Pagination.vue'
  
  export default {
    name: 'CourseList',
    components: {
      CourseCard,
      Pagination
    },
    props: {
      courses: {
        type: Array,
        required: true
      },
      showProgress: {
        type: Boolean,
        default: false
      },
      itemsPerPage: {
        type: Number,
        default: 8
      }
    },
    data() {
      return {
        searchQuery: '',
        activeFilter: 'all',
        currentPage: 1
      }
    },
    computed: {
      filteredCourses() {
        let result = this.courses
        
        // 根据筛选条件过滤
        if (this.activeFilter !== 'all') {
          result = result.filter(course => course.type === this.activeFilter)
        }
        
        // 根据搜索词过滤
        if (this.searchQuery) {
          const query = this.searchQuery.toLowerCase()
          result = result.filter(course => 
            course.title.toLowerCase().includes(query) || 
            course.description.toLowerCase().includes(query) ||
            course.instructor.toLowerCase().includes(query)
          )
        }
        
        return result
      },
      totalPages() {
        return Math.ceil(this.filteredCourses.length / this.itemsPerPage)
      },
      paginatedCourses() {
        const start = (this.currentPage - 1) * this.itemsPerPage
        const end = start + this.itemsPerPage
        return this.filteredCourses.slice(start, end)
      }
    },
    methods: {
      handleCourseClick(course) {
        this.$emit('course-click', course)
      },
      handlePageChange(page) {
        this.currentPage = page
      }
    },
    watch: {
      searchQuery() {
        this.currentPage = 1
      },
      activeFilter() {
        this.currentPage = 1
      }
    }
  }
  </script>
  
  <style scoped>
  .course-list .btn-group .btn {
    border-radius: 0.35rem;
  }
  
  .course-list .btn-group .btn:first-child {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  
  .course-list .btn-group .btn:last-child {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
  
  .course-list .btn-group .btn:not(:first-child):not(:last-child) {
    border-radius: 0;
  }
  
  .empty-courses {
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  </style>
  