<template>
    <header class="navbar navbar-dark sticky-top bg-dark flex-md-nowrap p-0 shadow">
      <a class="navbar-brand col-md-3 col-lg-2 me-0 px-3" href="#">在线学习平台</a>
      <button class="navbar-toggler position-absolute d-md-none collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#sidebarMenu" aria-controls="sidebarMenu" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="w-100"></div>
      <div class="navbar-nav">
        <div class="nav-item text-nowrap">
          <div class="dropdown">
            <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <i class="bi bi-person-circle"></i> {{ username }}
            </a>
            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
              <li><a class="dropdown-item" href="/profile">个人中心</a></li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item" href="#" @click="logout">退出登录</a></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex'
  
  export default {
    name: 'Header',
    computed: {
      ...mapGetters('auth', ['username'])
    },
    methods: {
      ...mapActions('auth', ['logout']),
      handleLogout() {
        this.logout()
          .then(() => {
            this.$router.push('/login')
          })
          .catch(error => {
            console.error('登出失败:', error)
            this.$store.dispatch('setError', '登出失败，请重试')
          })
      }
    }
  }
  </script>
  
  <style scoped>
  .navbar-brand {
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
  }
  
  .nav-link {
    color: rgba(255, 255, 255, 0.85);
  }
  
  .nav-link:hover {
    color: #fff;
  }
  </style>
  