<template>
  <div class="login-container">
    <v-container class="fill-height">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="6" lg="4">
          <v-card class="elevation-12">
            <v-toolbar color="primary" dark flat>
              <v-toolbar-title>用户登录</v-toolbar-title>
              <v-spacer></v-spacer>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon large target="_blank" v-on="on">
                    <v-icon>mdi-information</v-icon>
                  </v-btn>
                </template>
                <span>登录信息</span>
              </v-tooltip>
            </v-toolbar>
            
            <v-card-text>
              <v-form ref="loginForm" v-model="validForm" lazy-validation>
                <v-text-field
                  v-model="loginForm.username"
                  :rules="[rules.required]"
                  label="用户名/邮箱"
                  prepend-icon="mdi-account"
                  type="text"
                  required
                  outlined
                  dense
                ></v-text-field>
                
                <v-text-field
                  v-model="loginForm.password"
                  :rules="[rules.required]"
                  label="密码"
                  prepend-icon="mdi-lock"
                  :type="showPassword ? 'text' : 'password'"
                  :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  @click:append="showPassword = !showPassword"
                  required
                  outlined
                  dense
                  @keyup.enter="login"
                ></v-text-field>
                
                <div class="d-flex justify-space-between align-center mb-4">
                  <v-checkbox
                    v-model="loginForm.rememberMe"
                    label="记住我"
                    color="primary"
                    hide-details
                    class="mt-0"
                  ></v-checkbox>
                  
                  <a href="#" class="text-decoration-none" @click.prevent="forgotPassword">
                    忘记密码?
                  </a>
                </div>
                
                <v-btn
                  :loading="loading"
                  :disabled="!validForm"
                  color="primary"
                  block
                  large
                  @click="login"
                >
                  登录
                </v-btn>
                
                <div class="text-center mt-6">
                  <p class="text-body-2">
                    还没有账号?
                    <router-link to="/register" class="text-decoration-none">
                      立即注册
                    </router-link>
                  </p>
                </div>
                
                <v-divider class="my-6"></v-divider>
                
                <div class="text-center mb-4">
                  <p class="text-body-2 text--secondary">其他登录方式</p>
                </div>
                
                <div class="d-flex justify-center">
                  <v-btn
                    v-for="(provider, index) in socialProviders"
                    :key="index"
                    :color="provider.color"
                    class="mx-2"
                    icon
                    large
                    @click="socialLogin(provider.provider)"
                  >
                    <v-icon>{{ provider.icon }}</v-icon>
                  </v-btn>
                </div>
              </v-form>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    
    <!-- 忘记密码对话框 -->
    <v-dialog v-model="forgotPasswordDialog" max-width="500px">
      <v-card>
        <v-card-title class="text-h5">重置密码</v-card-title>
        
        <v-card-text>
          <v-form ref="forgotPasswordForm" v-model="validForgotPasswordForm" lazy-validation>
            <p class="text-body-1 mb-4">
              请输入您的邮箱地址，我们将向您发送重置密码的链接。
            </p>
            
            <v-text-field
              v-model="forgotPasswordForm.email"
              :rules="[rules.required, rules.email]"
              label="邮箱地址"
              prepend-icon="mdi-email"
              type="email"
              required
              outlined
              dense
            ></v-text-field>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="forgotPasswordDialog = false">
            取消
          </v-btn>
          <v-btn color="blue darken-1" text @click="submitForgotPassword" :disabled="!validForgotPasswordForm">
            发送
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'Login',
  data() {
    return {
      validForm: true,
      loading: false,
      showPassword: false,
      loginForm: {
        username: '',
        password: '',
        rememberMe: false
      },
      forgotPasswordDialog: false,
      validForgotPasswordForm: true,
      forgotPasswordForm: {
        email: ''
      },
      socialProviders: [
        { provider: 'wechat', icon: 'mdi-wechat', color: 'green' },
        { provider: 'qq', icon: 'mdi-qqchat', color: 'blue' },
        { provider: 'weibo', icon: 'mdi-sina-weibo', color: 'red' },
        { provider: 'github', icon: 'mdi-github', color: 'black' }
      ],
      rules: {
        required: value => !!value || '必填项',
        email: value => {
          const pattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          return pattern.test(value) || '请输入有效的邮箱地址'
        }
      }
    }
  },
  computed: {
    redirect() {
      return this.$route.query.redirect || '/'
    }
  },
  mounted() {
    // 如果已经登录，直接跳转到首页
    if (this.$store.getters['auth/isLoggedIn']) {
      this.$router.push(this.redirect)
    }
  },
  methods: {
    ...mapActions({
      loginAction: 'auth/login',
      socialLoginAction: 'auth/socialLogin',
      forgotPasswordAction: 'auth/forgotPassword'
    }),
    async login() {
      if (!this.$refs.loginForm.validate()) return
      
      this.loading = true
      
      try {
        await this.loginAction({
          username: this.loginForm.username,
          password: this.loginForm.password,
          rememberMe: this.loginForm.rememberMe
        })
        
        this.$store.dispatch('app/showNotification', {
          message: '登录成功',
          color: 'success'
        })
        
        // 跳转到之前的页面或首页
        this.$router.push(this.redirect)
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: error.response?.data?.message || '登录失败',
          color: 'error'
        })
      } finally {
        this.loading = false
      }
    },
    async socialLogin(provider) {
      try {
        await this.socialLoginAction(provider)
        
        this.$store.dispatch('app/showNotification', {
          message: '登录成功',
          color: 'success'
        })
        
        // 跳转到之前的页面或首页
        this.$router.push(this.redirect)
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: error.response?.data?.message || '登录失败',
          color: 'error'
        })
      }
    },
    forgotPassword() {
      this.forgotPasswordDialog = true
      this.forgotPasswordForm.email = ''
    },
    async submitForgotPassword() {
      if (!this.$refs.forgotPasswordForm.validate()) return
      
      try {
        await this.forgotPasswordAction(this.forgotPasswordForm.email)
        
        this.$store.dispatch('app/showNotification', {
          message: '重置密码链接已发送到您的邮箱',
          color: 'success'
        })
        
        this.forgotPasswordDialog = false
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: error.response?.data?.message || '发送失败',
          color: 'error'
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import "@/assets/css/variables.scss";

.login-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}
</style>
