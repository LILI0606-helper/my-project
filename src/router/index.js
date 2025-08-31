import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from 'D:/VueProjects/my-one-project/my-project/src/views/Home.vue'
import Login from 'D:/VueProjects/my-one-project/my-project/src/views/Login.vue'
import Register from 'D:/VueProjects/my-one-project/my-project/src/views/Register.vue'
import Dashboard from 'D:/VueProjects/my-one-project/my-project/src/views/Dashboard.vue'
import CourseList from 'D:/VueProjects/my-one-project/my-project/src/views/CourseList.vue'
import CourseDetail from 'D:/VueProjects/my-one-project/my-project/src/views/CourseDetail.vue'
import StudyTools from 'D:/VueProjects/my-one-project/my-project/src/views/StudyTools.vue'
import Profile from 'D:/VueProjects/my-one-project/my-project/src/views/Profile.vue'
import Chat from 'D:/VueProjects/my-one-project/my-project/src/views/Chat.vue'

// 管理员路由
import AdminDashboard from 'D:/VueProjects/my-one-project/my-project/src/views/Admin/AdminDashboard.vue'
import UserManagement from 'D:/VueProjects/my-one-project/my-project/src/views/Admin/UserManagement.vue'
import CourseManagement from 'D:/VueProjects/my-one-project/my-project/src/views/Admin/CourseManagement.vue'
import DataAnalytics from 'D:/VueProjects/my-one-project/my-project/src/views/Admin/DataAnalytics.vue'
import SystemSettings from 'D:/VueProjects/my-one-project/my-project/src/views/Admin/SystemSettings.vue'

import store from '../store'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/courses',
    name: 'CourseList',
    component: CourseList,
    meta: { requiresAuth: true }
  },
  {
    path: '/courses/:id',
    name: 'CourseDetail',
    component: CourseDetail,
    meta: { requiresAuth: true }
  },
  {
    path: '/study',
    name: 'StudyTools',
    component: StudyTools,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/chat',
    name: 'Chat',
    component: Chat,
    meta: { requiresAuth: true }
  },
  // 管理员路由
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/users',
    name: 'UserManagement',
    component: UserManagement,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/courses',
    name: 'CourseManagement',
    component: CourseManagement,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/analytics',
    name: 'DataAnalytics',
    component: DataAnalytics,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/admin/settings',
    name: 'SystemSettings',
    component: SystemSettings,
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// 导航守卫
router.beforeEach((to, from, next) => {
  const isLoggedIn = store.getters['auth/isLoggedIn']
  const isAdmin = store.getters['auth/isAdmin']
  
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isLoggedIn) {
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
    } else if (to.matched.some(record => record.meta.requiresAdmin) && !isAdmin) {
      next({ path: '/dashboard' }) // 非管理员用户重定向到仪表盘
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
