<template>
    <nav id="sidebarMenu" class="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse">
      <div class="position-sticky pt-3">
        <ul class="nav flex-column">
          <li class="nav-item">
            <router-link to="/dashboard" class="nav-link" active-class="active">
              <i class="bi bi-speedometer2"></i> 仪表盘
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/courses" class="nav-link" active-class="active">
              <i class="bi bi-book"></i> 课程学习
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/study" class="nav-link" active-class="active">
              <i class="bi bi-tools"></i> 学习工具
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/profile" class="nav-link" active-class="active">
              <i class="bi bi-person"></i> 个人中心
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/chat" class="nav-link" active-class="active">
              <i class="bi bi-chat-dots"></i> 聊天交流
            </router-link>
          </li>
        </ul>
  
        <h6 class="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted">
          <span>管理功能</span>
        </h6>
        <ul class="nav flex-column mb-2" v-if="isAdmin">
          <li class="nav-item">
            <router-link to="/admin" class="nav-link" active-class="active">
              <i class="bi bi-speedometer2"></i> 管理面板
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/admin/users" class="nav-link" active-class="active">
              <i class="bi bi-people"></i> 用户管理
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/admin/courses" class="nav-link" active-class="active">
              <i class="bi bi-book"></i> 课程管理
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/admin/analytics" class="nav-link" active-class="active">
              <i class="bi bi-graph-up"></i> 数据分析
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/admin/settings" class="nav-link" active-class="active">
              <i class="bi bi-gear"></i> 系统设置
            </router-link>
          </li>
        </ul>
      </div>
    </nav>
  </template>
  
  <script>
  import { mapGetters } from 'vuex'
  
  export default {
    name: 'Sidebar',
    computed: {
      ...mapGetters('auth', ['isAdmin'])
    }
  }
  </script>
  
  <style scoped>
  .sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 100;
    padding: 48px 0 0;
    box-shadow: inset -1px 0 0 rgba(0, 0, 0, 0.1);
  }
  
  .sidebar-sticky {
    position: relative;
    top: 0;
    height: calc(100vh - 48px);
    padding-top: 0.5rem;
    overflow-x: hidden;
    overflow-y: auto;
  }
  
  .sidebar .nav-link {
    font-weight: 500;
    color: #333;
    padding: 0.5rem 1rem;
  }
  
  .sidebar .nav-link.active {
    color: #007bff;
  }
  
  .sidebar .nav-link i {
    margin-right: 8px;
  }
  
  .sidebar-heading {
    font-size: 0.75rem;
    text-transform: uppercase;
  }
  </style>
  