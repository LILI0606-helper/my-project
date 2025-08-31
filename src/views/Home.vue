<template>
  <div class="home">
    <!-- 轮播图 -->
    <v-carousel
      cycle
      height="500"
      hide-delimiter-background
      show-arrows-on-hover
      class="mb-8"
    >
      <v-carousel-item
        v-for="(banner, i) in banners"
        :key="i"
        :src="banner.image"
        :to="banner.link"
      >
        <v-row
          class="fill-height"
          align="center"
          justify="center"
        >
          <div class="text-center">
            <h1 class="text-h2 font-weight-bold white--text mb-4">
              {{ banner.title }}
            </h1>
            <p class="text-h5 white--text">
              {{ banner.subtitle }}
            </p>
            <v-btn
              large
              color="primary"
              class="mt-4"
              :to="banner.buttonLink"
            >
              {{ banner.buttonText }}
            </v-btn>
          </div>
        </v-row>
      </v-carousel-item>
    </v-carousel>

    <!-- 特色课程 -->
    <v-container class="mb-12">
      <div class="text-center mb-8">
        <h2 class="text-h3 font-weight-bold mb-2">特色课程</h2>
        <p class="text-h6 text--secondary">精选优质课程，助您快速提升技能</p>
      </div>

      <v-row>
        <v-col
          v-for="course in featuredCourses"
          :key="course.id"
          cols="12" md="4"
        >
          <v-card
            class="course-card"
            @click="viewCourse(course.id)"
            height="100%"
          >
            <v-img
              :src="course.thumbnail || 'https://picsum.photos/seed/course/400/300.jpg'"
              :alt="course.title"
              height="200"
              class="align-end"
            >
              <v-chip
                color="rgba(0, 0, 0, 0.5)"
                dark
                small
                class="ma-2"
              >
                {{ course.category ? course.category.name : '未分类' }}
              </v-chip>
            </v-img>

            <v-card-title class="text-subtitle-1">
              {{ course.title }}
            </v-card-title>

            <v-card-subtitle>
              <div class="d-flex align-center">
                <v-avatar size="24" class="mr-2">
                  <img
                    :src="course.instructor.avatar || 'https://randomuser.me/api/portraits/men/85.jpg'"
                    :alt="course.instructor.username"
                  >
                </v-avatar>
                <span>{{ course.instructor.username }}</span>
              </div>
            </v-card-subtitle>

            <v-card-text>
              <div class="d-flex align-center mb-2">
                <v-rating
                  :value="course.rating || 0"
                  color="amber"
                  dense
                  half-increments
                  readonly
                  size="14"
                ></v-rating>
                <span class="text-caption ml-1">
                  ({{ course.reviewsCount || 0 }})
                </span>
              </div>

              <div class="d-flex justify-space-between align-center">
                <div class="text-h6 primary--text font-weight-bold">
                  ¥{{ course.price.toFixed(2) }}
                </div>
                <div class="text-caption text--secondary">
                  {{ course.enrollments || 0 }} 人报名
                </div>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <div class="text-center mt-6">
        <v-btn
          large
          outlined
          color="primary"
          to="/courses"
        >
          查看全部课程
        </v-btn>
      </div>
    </v-container>

    <!-- 平台优势 -->
    <v-container class="grey lighten-4 py-8 mb-12">
      <div class="text-center mb-8">
        <h2 class="text-h3 font-weight-bold mb-2">平台优势</h2>
        <p class="text-h6 text--secondary">为什么选择我们</p>
      </div>

      <v-row>
        <v-col
          v-for="(advantage, i) in advantages"
          :key="i"
          cols="12" md="3"
          class="text-center"
        >
          <v-avatar size="80" color="primary" class="mb-4">
            <v-icon dark size="40">{{ advantage.icon }}</v-icon>
          </v-avatar>
          <h3 class="text-h5 font-weight-bold mb-2">{{ advantage.title }}</h3>
          <p class="text-body-1">{{ advantage.description }}</p>
        </v-col>
      </v-row>
    </v-container>

    <!-- 热门讲师 -->
    <v-container class="mb-12">
      <div class="text-center mb-8">
        <h2 class="text-h3 font-weight-bold mb-2">热门讲师</h2>
        <p class="text-h6 text--secondary">专业讲师团队，为您提供优质教学</p>
      </div>

      <v-row>
        <v-col
          v-for="instructor in popularInstructors"
          :key="instructor.id"
          cols="12" md="3"
        >
          <v-card
            class="instructor-card text-center"
            @click="viewInstructor(instructor.id)"
            height="100%"
          >
            <v-card-text>
              <v-avatar size="100" class="mb-4">
                <img
                  :src="instructor.avatar || 'https://randomuser.me/api/portraits/men/85.jpg'"
                  :alt="instructor.username"
                >
              </v-avatar>

              <h3 class="text-h5 font-weight-bold mb-1">{{ instructor.username }}</h3>
              <p class="text-body-2 text--secondary mb-3">{{ instructor.title }}</p>

              <div class="d-flex justify-center mb-3">
                <div class="text-center mx-3">
                  <div class="text-h5 font-weight-bold">{{ instructor.coursesCount || 0 }}</div>
                  <div class="text-caption">课程</div>
                </div>
                <div class="text-center mx-3">
                  <div class="text-h5 font-weight-bold">{{ instructor.studentsCount || 0 }}</div>
                  <div class="text-caption">学员</div>
                </div>
                <div class="text-center mx-3">
                  <div class="text-h5 font-weight-bold">{{ instructor.rating || 0 }}</div>
                  <div class="text-caption">评分</div>
                </div>
              </div>

              <v-btn
                outlined
                small
                color="primary"
                @click.stop="followInstructor(instructor)"
              >
                <v-icon left small>{{ instructor.isFollowed ? 'mdi-account-check' : 'mdi-account-plus' }}</v-icon>
                {{ instructor.isFollowed ? '已关注' : '关注' }}
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <div class="text-center mt-6">
        <v-btn
          large
          outlined
          color="primary"
          to="/instructors"
        >
          查看全部讲师
        </v-btn>
      </div>
    </v-container>

    <!-- 学员评价 -->
    <v-container class="grey lighten-4 py-8 mb-12">
      <div class="text-center mb-8">
        <h2 class="text-h3 font-weight-bold mb-2">学员评价</h2>
        <p class="text-h6 text--secondary">听听学员怎么说</p>
      </div>

      <v-row>
        <v-col
          v-for="(testimonial, i) in testimonials"
          :key="i"
          cols="12" md="4"
        >
          <v-card
            class="testimonial-card"
            height="100%"
          >
            <v-card-text>
              <div class="d-flex align-center mb-4">
                <v-avatar size="50" class="mr-3">
                  <img
                    :src="testimonial.user.avatar || 'https://randomuser.me/api/portraits/men/85.jpg'"
                    :alt="testimonial.user.username"
                  >
                </v-avatar>
                <div>
                  <h4 class="text-h6 font-weight-bold">{{ testimonial.user.username }}</h4>
                  <div class="d-flex align-center">
                    <v-rating
                      :value="testimonial.rating"
                      color="amber"
                      dense
                      half-increments
                      readonly
                      size="14"
                    ></v-rating>
                  </div>
                </div>
              </div>

              <p class="text-body-1 italic">"{{ testimonial.content }}"</p>

              <div class="text-caption text--secondary mt-4">
                {{ formatDate(testimonial.date) }} · {{ testimonial.course }}
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- 最新动态 -->
    <v-container class="mb-12">
      <div class="text-center mb-8">
        <h2 class="text-h3 font-weight-bold mb-2">最新动态</h2>
        <p class="text-h6 text--secondary">了解平台最新资讯</p>
      </div>

      <v-row>
        <v-col
          v-for="(news, i) in latestNews"
          :key="i"
          cols="12" md="4"
        >
          <v-card
            class="news-card"
            @click="viewNews(news.id)"
            height="100%"
          >
            <v-img
              :src="news.image || 'https://picsum.photos/seed/news/400/300.jpg'"
              :alt="news.title"
              height="180"
            ></v-img>

            <v-card-title class="text-subtitle-1">
              {{ news.title }}
            </v-card-title>

            <v-card-text>
              <p class="text-body-2 text-truncate-2">{{ news.summary }}</p>
              
              <div class="d-flex justify-space-between align-center mt-4">
                <div class="text-caption text--secondary">
                  {{ formatDate(news.date) }}
                </div>
                <v-btn
                  text
                  small
                  color="primary"
                  @click.stop="viewNews(news.id)"
                >
                  阅读更多
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>

      <div class="text-center mt-6">
        <v-btn
          large
          outlined
          color="primary"
          to="/news"
        >
          查看全部动态
        </v-btn>
      </div>
    </v-container>

    <!-- 订阅区域 -->
    <v-container class="primary py-12 mb-12">
      <v-row align="center">
        <v-col cols="12" md="6">
          <h2 class="text-h3 font-weight-bold white--text mb-4">订阅我们的通讯</h2>
          <p class="text-h6 white--text">获取最新课程信息和学习资源</p>
        </v-col>
        
        <v-col cols="12" md="6">
          <v-form @submit.prevent="subscribeNewsletter">
            <v-row>
              <v-col cols="8">
                <v-text-field
                  v-model="email"
                  :rules="[rules.email]"
                  label="请输入您的邮箱"
                  dark
                  outlined
                  dense
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col cols="4">
                <v-btn
                  type="submit"
                  color="white"
                  class="primary--text"
                  depressed
                  block
                  large
                  :loading="subscribing"
                >
                  订阅
                </v-btn>
              </v-col>
            </v-row>
          </v-form>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'Home',
  data() {
    return {
      banners: [
        {
          image: 'https://picsum.photos/seed/banner1/1920/500.jpg',
          title: '提升您的专业技能',
          subtitle: '与行业专家一起学习，快速掌握前沿技术',
          buttonText: '探索课程',
          buttonLink: '/courses',
          link: '/courses'
        },
        {
          image: 'https://picsum.photos/seed/banner2/1920/500.jpg',
          title: '开启学习之旅',
          subtitle: '数千门课程，满足您的学习需求',
          buttonText: '立即注册',
          buttonLink: '/register',
          link: '/register'
        },
        {
          image: 'https://picsum.photos/seed/banner3/1920/500.jpg',
          title: '成为专业讲师',
          subtitle: '分享您的知识，影响更多学习者',
          buttonText: '了解更多',
          buttonLink: '/instructor',
          link: '/instructor'
        }
      ],
      featuredCourses: [],
      advantages: [
        {
          icon: 'mdi-school',
          title: '专业课程',
          description: '精心设计的课程内容，由行业专家授课'
        },
        {
          icon: 'mdi-laptop',
          title: '随时随地',
          description: '支持多设备学习，灵活安排学习时间'
        },
        {
          icon: 'mdi-certificate',
          title: '权威认证',
          description: '完成课程获得专业认证，提升职业竞争力'
        },
        {
          icon: 'mdi-headset',
          title: '贴心服务',
          description: '专业客服团队，解决学习过程中的问题'
        }
      ],
      popularInstructors: [],
      testimonials: [],
      latestNews: [],
      email: '',
      subscribing: false,
      rules: {
        email: value => {
          const pattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          return pattern.test(value) || '请输入有效的邮箱地址'
        }
      }
    }
  },
  mounted() {
    this.fetchHomeData()
  },
  methods: {
    ...mapActions({
      fetchFeaturedCourses: 'courses/fetchFeaturedCourses',
      fetchPopularInstructors: 'instructor/fetchPopularInstructors',
      fetchTestimonials: 'home/fetchTestimonials',
      fetchLatestNews: 'news/fetchLatestNews',
      subscribeToNewsletter: 'home/subscribeToNewsletter',
      followInstructorById: 'instructor/followInstructor'
    }),
    async fetchHomeData() {
      try {
        // 获取特色课程
        this.featuredCourses = await this.fetchFeaturedCourses(6)
        
        // 获取热门讲师
        this.popularInstructors = await this.fetchPopularInstructors(4)
        
        // 获取学员评价
        this.testimonials = await this.fetchTestimonials(3)
        
        // 获取最新动态
        this.latestNews = await this.fetchLatestNews(3)
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '获取数据失败',
          color: 'error'
        })
      }
    },
    async subscribeNewsletter() {
      if (!this.email) return
      
      this.subscribing = true
      
      try {
        await this.subscribeToNewsletter(this.email)
        this.$store.dispatch('app/showNotification', {
          message: '订阅成功',
          color: 'success'
        })
        this.email = ''
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '订阅失败',
          color: 'error'
        })
      } finally {
        this.subscribing = false
      }
    },
    viewCourse(courseId) {
      this.$router.push(`/courses/${courseId}`)
    },
    viewInstructor(instructorId) {
      this.$router.push(`/instructors/${instructorId}`)
    },
    viewNews(newsId) {
      this.$router.push(`/news/${newsId}`)
    },
    async followInstructor(instructor) {
      try {
        await this.followInstructorById(instructor.id)
        instructor.isFollowed = !instructor.isFollowed
        this.$store.dispatch('app/showNotification', {
          message: instructor.isFollowed ? '已关注讲师' : '已取消关注',
          color: 'success'
        })
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '操作失败',
          color: 'error'
        })
      }
    },
    formatDate(date) {
      if (!date) return ''
      
      const d = new Date(date)
      return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    }
  }
}
</script>

<style lang="scss" scoped>
@import "@/assets/css/variables.scss";

.home {
  .course-card,
  .instructor-card,
  .testimonial-card,
  .news-card {
    cursor: pointer;
    transition: transform 0.3s, box-shadow 0.3s;
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
  }
  
 .text-truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

}
</style>
