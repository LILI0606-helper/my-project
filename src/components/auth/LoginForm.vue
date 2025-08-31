<template>
    <div class="login-form">
      <div class="text-center mb-4">
        <h1 class="h3 mb-3 font-weight-normal">登录</h1>
        <p class="text-muted">请输入您的账号和密码</p>
      </div>
      
      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="username" class="form-label">用户名</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-person"></i></span>
            <input 
              type="text" 
              class="form-control" 
              id="username" 
              v-model="credentials.username"
              :class="{ 'is-invalid': errors.username }"
              placeholder="请输入用户名"
              required
            >
            <div class="invalid-feedback" v-if="errors.username">
              {{ errors.username }}
            </div>
          </div>
        </div>
        
        <div class="mb-3">
          <label for="password" class="form-label">密码</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-lock"></i></span>
            <input 
              :type="showPassword ? 'text' : 'password'" 
              class="form-control" 
              id="password" 
              v-model="credentials.password"
              :class="{ 'is-invalid': errors.password }"
              placeholder="请输入密码"
              required
            >
            <button class="btn btn-outline-secondary" type="button" @click="togglePassword">
              <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
            </button>
            <div class="invalid-feedback" v-if="errors.password">
              {{ errors.password }}
            </div>
          </div>
        </div>
        
        <div class="mb-3 form-check">
          <input type="checkbox" class="form-check-input" id="rememberMe" v-model="credentials.rememberMe">
          <label class="form-check-label" for="rememberMe">
            记住我
          </label>
        </div>
        
        <div class="d-grid gap-2">
          <button class="btn btn-primary" type="submit" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            登录
          </button>
        </div>
        
        <div class="mt-3 text-center">
          <router-link to="/forgot-password" class="text-decoration-none">忘记密码？</router-link>
          <span class="mx-2">|</span>
          <router-link to="/register" class="text-decoration-none">注册新账号</router-link>
        </div>
      </form>
      
      <div class="mt-4 text-center">
        <p class="text-muted">其他登录方式</p>
        <div class="d-flex justify-content-center gap-2">
          <button class="btn btn-outline-primary" @click="socialLogin('wechat')">
            <i class="bi bi-wechat"></i>
          </button>
          <button class="btn btn-outline-primary" @click="socialLogin('qq')">
            <i class="bi bi-tencent-qq"></i>
          </button>
          <button class="btn btn-outline-primary" @click="socialLogin('weibo')">
            <i class="bi bi-sina-weibo"></i>
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapActions } from 'vuex'
  
  export default {
    name: 'LoginForm',
    data() {
      return {
        credentials: {
          username: '',
          password: '',
          rememberMe: false
        },
        errors: {
          username: '',
          password: ''
        },
        loading: false,
        showPassword: false
      }
    },
    methods: {
      ...mapActions('auth', ['login']),
      validateForm() {
        let isValid = true
        
        // 重置错误信息
        this.errors = {
          username: '',
          password: ''
        }
        
        // 验证用户名
        if (!this.credentials.username) {
          this.errors.username = '请输入用户名'
          isValid = false
        }
        
        // 验证密码
        if (!this.credentials.password) {
          this.errors.password = '请输入密码'
          isValid = false
        }
        
        return isValid
      },
      async handleLogin() {
        if (!this.validateForm()) {
          return
        }
        
        this.loading = true
        
        try {
          await this.login(this.credentials)
          
          // 登录成功，跳转到首页或之前尝试访问的页面
          const redirectPath = this.$route.query.redirect || '/'
          this.$router.push(redirectPath)
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '登录成功', type: 'success' })
        } catch (error) {
          // 显示错误消息
          this.$store.dispatch('setError', { message: error.message || '登录失败，请检查您的用户名和密码', type: 'danger' })
        } finally {
          this.loading = false
        }
      },
      togglePassword() {
        this.showPassword = !this.showPassword
      },
      socialLogin(provider) {
        // 社交登录
        console.log('Social login with:', provider)
        // 这里应该调用相应的社交登录API
        this.$store.dispatch('setError', { message: `${provider}登录功能正在开发中`, type: 'info' })
      }
    }
  }
  </script>
  
  <style scoped>
  .login-form {
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  }
  
  .input-group-text {
    background-color: #f8f9fc;
    border-right: none;
  }
  
  .input-group .form-control {
    border-left: none;
  }
  
  .input-group .form-control:focus {
    border-color: #bac8f3;
    box-shadow: 0 0 0 0.2rem rgba(78, 115, 223, 0.25);
  }
  
  .btn-outline-primary {
    border-radius: 50%;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  </style>
  