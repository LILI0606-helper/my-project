<template>
    <div class="register-form">
      <div class="text-center mb-4">
        <h1 class="h3 mb-3 font-weight-normal">注册</h1>
        <p class="text-muted">创建一个新账号</p>
      </div>
      
      <form @submit.prevent="handleRegister">
        <div class="mb-3">
          <label for="username" class="form-label">用户名</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-person"></i></span>
            <input 
              type="text" 
              class="form-control" 
              id="username" 
              v-model="userData.username"
              :class="{ 'is-invalid': errors.username }"
              placeholder="请输入用户名"
              required
            >
            <div class="invalid-feedback" v-if="errors.username">
              {{ errors.username }}
            </div>
          </div>
          <div class="form-text">用户名长度为3-20个字符，只能包含字母、数字和下划线</div>
        </div>
        
        <div class="mb-3">
          <label for="email" class="form-label">邮箱</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-envelope"></i></span>
            <input 
              type="email" 
              class="form-control" 
              id="email" 
              v-model="userData.email"
              :class="{ 'is-invalid': errors.email }"
              placeholder="请输入邮箱"
              required
            >
            <div class="invalid-feedback" v-if="errors.email">
              {{ errors.email }}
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
              v-model="userData.password"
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
          <div class="form-text">密码长度至少8位，必须包含大小写字母和数字</div>
        </div>
        
        <div class="mb-3">
          <label for="confirmPassword" class="form-label">确认密码</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-lock"></i></span>
            <input 
              :type="showConfirmPassword ? 'text' : 'password'" 
              class="form-control" 
              id="confirmPassword" 
              v-model="userData.confirmPassword"
              :class="{ 'is-invalid': errors.confirmPassword }"
              placeholder="请再次输入密码"
              required
            >
            <button class="btn btn-outline-secondary" type="button" @click="toggleConfirmPassword">
              <i :class="showConfirmPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
            </button>
            <div class="invalid-feedback" v-if="errors.confirmPassword">
              {{ errors.confirmPassword }}
            </div>
          </div>
        </div>
        
        <div class="mb-3">
          <label for="phone" class="form-label">手机号</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-telephone"></i></span>
            <input 
              type="tel" 
              class="form-control" 
              id="phone" 
              v-model="userData.phone"
              :class="{ 'is-invalid': errors.phone }"
              placeholder="请输入手机号"
            >
            <div class="invalid-feedback" v-if="errors.phone">
              {{ errors.phone }}
            </div>
          </div>
        </div>
        
        <div class="mb-3 form-check">
          <input type="checkbox" class="form-check-input" id="agreeTerms" v-model="userData.agreeTerms">
          <label class="form-check-label" for="agreeTerms">
            我已阅读并同意 <a href="#" @click.prevent="showTerms">服务条款</a> 和 <a href="#" @click.prevent="showPrivacy">隐私政策</a>
          </label>
          <div class="invalid-feedback d-block" v-if="errors.agreeTerms">
            {{ errors.agreeTerms }}
          </div>
        </div>
        
        <div class="mb-3 form-check">
          <input type="checkbox" class="form-check-input" id="subscribeNewsletter" v-model="userData.subscribeNewsletter">
          <label class="form-check-label" for="subscribeNewsletter">
            订阅我们的新闻通讯
          </label>
        </div>
        
        <div class="d-grid gap-2">
          <button class="btn btn-primary" type="submit" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            注册
          </button>
        </div>
        
        <div class="mt-3 text-center">
          <span>已有账号？</span>
          <router-link to="/login" class="text-decoration-none">立即登录</router-link>
        </div>
      </form>
      
      <div class="mt-4 text-center">
        <p class="text-muted">其他注册方式</p>
        <div class="d-flex justify-content-center gap-2">
          <button class="btn btn-outline-primary" @click="socialRegister('wechat')">
            <i class="bi bi-wechat"></i>
          </button>
          <button class="btn btn-outline-primary" @click="socialRegister('qq')">
            <i class="bi bi-tencent-qq"></i>
          </button>
          <button class="btn btn-outline-primary" @click="socialRegister('weibo')">
            <i class="bi bi-sina-weibo"></i>
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapActions } from 'vuex'
  
  export default {
    name: 'RegisterForm',
    data() {
      return {
        userData: {
          username: '',
          email: '',
          password: '',
          confirmPassword: '',
          phone: '',
          agreeTerms: false,
          subscribeNewsletter: false
        },
        errors: {
          username: '',
          email: '',
          password: '',
          confirmPassword: '',
          phone: '',
          agreeTerms: ''
        },
        loading: false,
        showPassword: false,
        showConfirmPassword: false
      }
    },
    methods: {
      ...mapActions('auth', ['register']),
      validateForm() {
        let isValid = true
        
        // 重置错误信息
        this.errors = {
          username: '',
          email: '',
          password: '',
          confirmPassword: '',
          phone: '',
          agreeTerms: ''
        }
        
        // 验证用户名
        if (!this.userData.username) {
          this.errors.username = '请输入用户名'
          isValid = false
        } else if (this.userData.username.length < 3 || this.userData.username.length > 20) {
          this.errors.username = '用户名长度为3-20个字符'
          isValid = false
        } else if (!/^[a-zA-Z0-9_]+$/.test(this.userData.username)) {
          this.errors.username = '用户名只能包含字母、数字和下划线'
          isValid = false
        }
        
        // 验证邮箱
        if (!this.userData.email) {
          this.errors.email = '请输入邮箱'
          isValid = false
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.userData.email)) {
          this.errors.email = '请输入有效的邮箱地址'
          isValid = false
        }
        
        // 验证密码
        if (!this.userData.password) {
          this.errors.password = '请输入密码'
          isValid = false
        } else if (this.userData.password.length < 8) {
          this.errors.password = '密码长度至少8位'
          isValid = false
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(this.userData.password)) {
          this.errors.password = '密码必须包含大小写字母和数字'
          isValid = false
        }
        
        // 验证确认密码
        if (!this.userData.confirmPassword) {
          this.errors.confirmPassword = '请再次输入密码'
          isValid = false
        } else if (this.userData.confirmPassword !== this.userData.password) {
          this.errors.confirmPassword = '两次输入的密码不一致'
          isValid = false
        }
        
        // 验证手机号
        if (this.userData.phone && !/^1[3-9]\d{9}$/.test(this.userData.phone)) {
          this.errors.phone = '请输入有效的手机号'
          isValid = false
        }
        
        // 验证服务条款
        if (!this.userData.agreeTerms) {
          this.errors.agreeTerms = '请阅读并同意服务条款和隐私政策'
          isValid = false
        }
        
        return isValid
      },
      async handleRegister() {
        if (!this.validateForm()) {
          return
        }
        
        this.loading = true
        
        try {
          // 准备注册数据
          const registerData = {
            username: this.userData.username,
            email: this.userData.email,
            password: this.userData.password,
            phone: this.userData.phone || null,
            subscribeNewsletter: this.userData.subscribeNewsletter
          }
          
          await this.register(registerData)
          
          // 注册成功，跳转到登录页
          this.$router.push('/login')
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '注册成功，请登录', type: 'success' })
        } catch (error) {
          // 显示错误消息
          this.$store.dispatch('setError', { message: error.message || '注册失败，请稍后再试', type: 'danger' })
        } finally {
          this.loading = false
        }
      },
      togglePassword() {
        this.showPassword = !this.showPassword
      },
      toggleConfirmPassword() {
        this.showConfirmPassword = !this.showConfirmPassword
      },
      showTerms() {
        // 显示服务条款
        this.$store.dispatch('setError', { message: '服务条款功能正在开发中', type: 'info' })
      },
      showPrivacy() {
        // 显示隐私政策
        this.$store.dispatch('setError', { message: '隐私政策功能正在开发中', type: 'info' })
      },
      socialRegister(provider) {
        // 社交注册
        console.log('Social register with:', provider)
        // 这里应该调用相应的社交注册API
        this.$store.dispatch('setError', { message: `${provider}注册功能正在开发中`, type: 'info' })
      }
    }
  }
  </script>
  
  <style scoped>
  .register-form {
    max-width: 500px;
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
  