<template>
  <div class="register-container">
    <v-container class="fill-height">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="6" lg="4">
          <v-card class="elevation-12">
            <v-toolbar color="primary" dark flat>
              <v-toolbar-title>用户注册</v-toolbar-title>
              <v-spacer></v-spacer>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn icon large target="_blank" v-on="on">
                    <v-icon>mdi-information</v-icon>
                  </v-btn>
                </template>
                <span>注册信息</span>
              </v-tooltip>
            </v-toolbar>
            
            <v-card-text>
              <v-form ref="registerForm" v-model="validForm" lazy-validation>
                <v-text-field
                  v-model="registerForm.username"
                  :rules="[rules.required, rules.usernameMin, rules.usernameMax]"
                  label="用户名"
                  prepend-icon="mdi-account"
                  type="text"
                  required
                  outlined
                  dense
                  counter
                  maxlength="20"
                ></v-text-field>
                
                <v-text-field
                  v-model="registerForm.email"
                  :rules="[rules.required, rules.email]"
                  label="邮箱"
                  prepend-icon="mdi-email"
                  type="email"
                  required
                  outlined
                  dense
                ></v-text-field>
                
                <v-text-field
                  v-model="registerForm.password"
                  :rules="[rules.required, rules.passwordMin]"
                  label="密码"
                  prepend-icon="mdi-lock"
                  :type="showPassword ? 'text' : 'password'"
                  :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  @click:append="showPassword = !showPassword"
                  required
                  outlined
                  dense
                  counter
                ></v-text-field>
                
                <v-text-field
                  v-model="registerForm.confirmPassword"
                  :rules="[rules.required, rules.passwordMatch]"
                  label="确认密码"
                  prepend-icon="mdi-lock-check"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  :append-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  @click:append="showConfirmPassword = !showConfirmPassword"
                  required
                  outlined
                  dense
                ></v-text-field>
                
                <v-select
                  v-model="registerForm.role"
                  :items="roleOptions"
                  :rules="[rules.required]"
                  label="用户类型"
                  prepend-icon="mdi-account-group"
                  required
                  outlined
                  dense
                ></v-select>
                
                <v-checkbox
                  v-model="registerForm.agreeTerms"
                  :rules="[rules.required]"
                  required
                >
                  <template v-slot:label>
                    <div>
                      我已阅读并同意
                      <a href="#" @click.prevent="showTermsDialog">服务条款</a>
                      和
                      <a href="#" @click.prevent="showPrivacyDialog">隐私政策</a>
                    </div>
                  </template>
                </v-checkbox>
                
                <v-btn
                  :loading="loading"
                  :disabled="!validForm"
                  color="primary"
                  block
                  large
                  class="mt-4"
                  @click="register"
                >
                  注册
                </v-btn>
                
                <div class="text-center mt-6">
                  <p class="text-body-2">
                    已有账号?
                    <router-link to="/login" class="text-decoration-none">
                      立即登录
                    </router-link>
                  </p>
                </div>
                
                <v-divider class="my-6"></v-divider>
                
                <div class="text-center mb-4">
                  <p class="text-body-2 text--secondary">其他注册方式</p>
                </div>
                
                <div class="d-flex justify-center">
                  <v-btn
                    v-for="(provider, index) in socialProviders"
                    :key="index"
                    :color="provider.color"
                    class="mx-2"
                    icon
                    large
                    @click="socialRegister(provider.provider)"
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
    
    <!-- 服务条款对话框 -->
    <v-dialog v-model="termsDialog" max-width="800px" scrollable>
      <v-card>
        <v-card-title class="text-h5">服务条款</v-card-title>
        
        <v-card-text>
          <div class="terms-content">
            <h3>1. 服务条款的接受</h3>
            <p>欢迎使用我们的在线教育平台。通过访问或使用我们的服务，您同意受本服务条款的约束。如果您不同意这些条款，请不要使用我们的服务。</p>
            
            <h3>2. 服务的提供</h3>
            <p>我们提供在线教育服务，包括但不限于在线课程、学习资源、考试服务等。我们保留随时修改、暂停或终止服务的权利，无需事先通知。</p>
            
            <h3>3. 用户账户</h3>
            <p>为了使用我们的服务，您需要创建一个账户。您有责任保护您的账户信息，并对您账户下的所有活动负责。</p>
            
            <h3>4. 用户行为</h3>
            <p>您同意不会使用我们的服务进行任何非法或未经授权的目的，包括但不限于侵犯他人版权、传播恶意软件、骚扰他人等。</p>
            
            <h3>5. 知识产权</h3>
            <p>我们平台上的所有内容，包括但不限于课程、视频、文本、图像等，均受版权法保护。未经授权，您不得复制、分发或修改这些内容。</p>
            
            <h3>6. 免责声明</h3>
            <p>我们的服务按"现状"提供，不提供任何明示或暗示的保证。我们不保证服务的准确性、可靠性或适用性。</p>
            
            <h3>7. 责任限制</h3>
            <p>在任何情况下，我们对因使用或无法使用服务而产生的任何直接、间接、偶然、特殊或后果性损害概不负责。</p>
            
            <h3>8. 条款的修改</h3>
            <p>我们保留随时修改这些条款的权利。修改后的条款将在发布时生效。继续使用我们的服务即表示您接受修改后的条款。</p>
            
            <h3>9. 终止服务</h3>
            <p>我们保留随时终止您访问服务的权利，无论是否事先通知。</p>
            
            <h3>10. 适用法律</h3>
            <p>这些条款受中华人民共和国法律管辖，任何争议应通过友好协商解决。</p>
          </div>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="termsDialog = false">
            关闭
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    
    <!-- 隐私政策对话框 -->
    <v-dialog v-model="privacyDialog" max-width="800px" scrollable>
      <v-card>
        <v-card-title class="text-h5">隐私政策</v-card-title>
        
        <v-card-text>
          <div class="privacy-content">
            <h3>1. 信息收集</h3>
            <p>我们收集您提供的信息，例如姓名、电子邮件地址、电话号码等。我们还自动收集您使用服务时产生的信息，例如IP地址、浏览器类型、访问时间等。</p>
            
            <h3>2. 信息使用</h3>
            <p>我们使用收集的信息来提供、维护和改进我们的服务，处理交易，发送通知，以及提供客户支持。</p>
            
            <h3>3. 信息共享</h3>
            <p>我们不会出售、交易或转让您的个人信息给第三方，除非得到您的同意或法律要求。我们可能与服务提供商共享您的信息，以帮助我们提供服务。</p>
            
            <h3>4. 信息安全</h3>
            <p>我们采取合理的安全措施来保护您的个人信息，防止未经授权的访问、使用或披露。但是，没有任何互联网传输方法是100%安全的。</p>
            
            <h3>5. 您的选择</h3>
            <p>您可以更新或更正您的个人信息，选择不接收某些通信，或删除您的账户。请注意，删除您的账户可能无法恢复。</p>
            
            <h3>6. 儿童隐私</h3>
            <p>我们的服务不面向13岁以下的儿童。我们不会故意收集13岁以下儿童的个人信息。</p>
            
            <h3>7. 隐私政策的变更</h3>
            <p>我们可能会不时更新我们的隐私政策。变更后的政策将在发布时生效。继续使用我们的服务即表示您接受修改后的政策。</p>
            
            <h3>8. 联系我们</h3>
            <p>如果您对我们的隐私政策有任何疑问或建议，请通过以下方式联系我们：privacy@example.com</p>
          </div>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="privacyDialog = false">
            关闭
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'Register',
  data() {
    return {
      validForm: true,
      loading: false,
      showPassword: false,
      showConfirmPassword: false,
      registerForm: {
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'student',
        agreeTerms: false
      },
      roleOptions: [
        { text: '学生', value: 'student' },
        { text: '教师', value: 'teacher' }
      ],
      socialProviders: [
        { provider: 'wechat', icon: 'mdi-wechat', color: 'green' },
        { provider: 'qq', icon: 'mdi-qqchat', color: 'blue' },
        { provider: 'weibo', icon: 'mdi-sina-weibo', color: 'red' },
        { provider: 'github', icon: 'mdi-github', color: 'black' }
      ],
      termsDialog: false,
      privacyDialog: false,
      rules: {
        required: value => !!value || '必填项',
        usernameMin: v => v.length >= 3 || '用户名至少3个字符',
        usernameMax: v => v.length <= 20 || '用户名最多20个字符',
        email: value => {
          const pattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
          return pattern.test(value) || '请输入有效的邮箱地址'
        },
        passwordMin: v => v.length >= 6 || '密码至少6个字符',
        passwordMatch: v => v === this.registerForm.password || '两次输入的密码不一致'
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
      registerAction: 'auth/register',
      socialRegisterAction: 'auth/socialRegister'
    }),
    async register() {
      if (!this.$refs.registerForm.validate()) return
      
      this.loading = true
      
      try {
        await this.registerAction({
          username: this.registerForm.username,
          email: this.registerForm.email,
          password: this.registerForm.password,
          role: this.registerForm.role
        })
        
        this.$store.dispatch('app/showNotification', {
          message: '注册成功，请登录',
          color: 'success'
        })
        
        // 跳转到登录页面
        this.$router.push('/login')
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: error.response?.data?.message || '注册失败',
          color: 'error'
        })
      } finally {
        this.loading = false
      }
    },
    async socialRegister(provider) {
      try {
        await this.socialRegisterAction(provider)
        
        this.$store.dispatch('app/showNotification', {
          message: '注册成功',
          color: 'success'
        })
        
        // 跳转到之前的页面或首页
        this.$router.push(this.redirect)
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: error.response?.data?.message || '注册失败',
          color: 'error'
        })
      }
    },
    showTermsDialog() {
      this.termsDialog = true
    },
    showPrivacyDialog() {
      this.privacyDialog = true
    }
  }
}
</script>

<style lang="scss" scoped>
@import "@/assets/css/variables.scss";

.register-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  
  .terms-content,
  .privacy-content {
    h3 {
      margin-top: 16px;
      margin-bottom: 8px;
      font-weight: 600;
    }
    
    p {
      margin-bottom: 12px;
      line-height: 1.6;
    }
  }
}
</style>
