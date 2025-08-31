<template>
    <div class="course-list">
      <h1 class="h2 mb-4">课程列表</h1>
      
      <div class="row mb-4">
        <div class="col-md-6">
          <div class="input-group">
            <input type="text" class="form-control" placeholder="搜索课程..." v-model="searchQuery">
            <button class="btn btn-primary" type="button">
              <i class="bi bi-search"></i> 搜索
            </button>
          </div>
        </div>
        <div class="col-md-6 text-end">
          <div class="btn-group" role="group">
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'">全部课程</button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'public' }" @click="activeTab = 'public'">公共课</button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: activeTab === 'major' }" @click="activeTab = 'major'">专业课</button>
          </div>
        </div>
      </div>
  
      <div class="row">
        <div class="col-md-4 mb-4" v-for="course in filteredCourses" :key="course.id">
          <div class="card h-100">
            <img :src="course.image" class="card-img-top" alt="课程图片">
            <div class="card-body">
              <h5 class="card-title">{{ course.title }}</h5>
              <p class="card-text">{{ course.description }}</p>
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <span class="badge bg-primary">{{ course.category }}</span>
                  <span class="badge bg-secondary ms-1">{{ course.level }}</span>
                </div>
                <div class="text-warning">
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-half"></i>
                  {{ course.rating }}
                </div>
              </div>
            </div>
            <div class="card-footer bg-transparent">
              <div class="d-flex justify-content-between align-items-center">
                <small class="text-muted">{{ course.duration }} | {{ course.lessons }}课时</small>
                <router-link :to="'/courses/' + course.id" class="btn btn-sm btn-primary">开始学习</router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <nav aria-label="Page navigation" class="mt-4">
        <ul class="pagination justify-content-center">
          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <a class="page-link" href="#" @click.prevent="currentPage--">上一页</a>
          </li>
          <li class="page-item" v-for="page in totalPages" :key="page" :class="{ active: currentPage === page }">
            <a class="page-link" href="#" @click.prevent="currentPage = page">{{ page }}</a>
          </li>
          <li class="page-item" :class="{ disabled: currentPage === totalPages }">
            <a class="page-link" href="#" @click.prevent="currentPage++">下一页</a>
          </li>
        </ul>
      </nav>
    </div>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex'
  
  export default {
    name: 'CourseList',
    data() {
      return {
        searchQuery: '',
        activeTab: 'all',
        currentPage: 1,
        totalPages: 5,
        courses: [
          {
            id: 1,
            title: '高等数学',
            description: '微积分基础课程，涵盖极限、导数、积分等核心概念',
            category: '公共课',
            level: '基础',
            rating: 4.5,
            duration: '12周',
            lessons: 48,
            image: 'https://picsum.photos/seed/math/400/200.jpg',
            type: 'public'
          },
          {
            id: 2,
            title: '线性代数',
            description: '矩阵运算、向量空间、线性变换等线性代数核心内容',
            category: '公共课',
            level: '中级',
            rating: 4.2,
            duration: '10周',
            lessons: 40,
            image: 'https://picsum.photos/seed/algebra/400/200.jpg',
            type: 'public'
          },
          {
            id: 3,
            title: '概率论与数理统计',
            description: '概率分布、随机变量、假设检验等统计学基础',
            category: '公共课',
            level: '中级',
            rating: 4.3,
            duration: '10周',
            lessons: 40,
            image: 'https://picsum.photos/seed/probability/400/200.jpg',
            type: 'public'
          },
          {
            id: 4,
            title: '数据结构与算法',
            description: '常用数据结构与算法设计，提升编程能力',
            category: '专业课',
            level: '高级',
            rating: 4.7,
            duration: '14周',
            lessons: 56,
            image: 'https://picsum.photos/seed/algorithm/400/200.jpg',
            type: 'major'
          },
          {
            id: 5,
            title: '机器学习基础',
            description: '机器学习基本概念与常用算法',
            category: '专业课',
            level: '高级',
            rating: 4.6,
            duration: '12周',
            lessons: 48,
            image: 'https://picsum.photos/seed/ml/400/200.jpg',
            type: 'major'
          },
          {
            id: 6,
            title: '深度学习',
            description: '神经网络、卷积神经网络、循环神经网络等深度学习技术',
            category: '专业课',
            level: '高级',
            rating: 4.8,
            duration: '16周',
            lessons: 64,
            image: 'https://picsum.photos/seed/dl/400/200.jpg',
            type: 'major'
          }
        ]
      }
    },
    computed: {
      filteredCourses() {
        let result = this.courses
        
        // 根据标签筛选
        if (this.activeTab !== 'all') {
          result = result.filter(course => course.type === this.activeTab)
        }
        
        // 根据搜索词筛选
        if (this.searchQuery) {
          const query = this.searchQuery.toLowerCase()
          result = result.filter(course => 
            course.title.toLowerCase().includes(query) || 
            course.description.toLowerCase().includes(query)
          )
        }
        
        return result
      }
    },
    methods: {
      ...mapActions('courses', ['fetchCourses'])
    },
    mounted() {
      this.fetchCourses()
    }
  }
  </script>
  
  <style scoped>
  .course-list .card {
    transition: transform 0.3s ease;
  }
  
  .course-list .card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  }
  
  .card-img-top {
    height: 180px;
    object-fit: cover;
  }
  </style>
  