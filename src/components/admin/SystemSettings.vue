<template>
    <div class="system-settings">
      <div class="row">
        <div class="col-xl-8">
          <div class="card shadow mb-4">
            <div class="card-header py-3">
              <h6 class="m-0 font-weight-bold text-primary">系统设置</h6>
            </div>
            <div class="card-body">
              <form @submit.prevent="saveSettings">
                <div class="mb-4">
                  <h5 class="mb-3">基本设置</h5>
                  <div class="row">
                    <div class="col-md-6 mb-3">
                      <label for="site-name" class="form-label">网站名称</label>
                      <input type="text" class="form-control" id="site-name" v-model="settings.siteName" required>
                    </div>
                    <div class="col-md-6 mb-3">
                      <label for="site-url" class="form-label">网站地址</label>
                      <input type="url" class="form-control" id="site-url" v-model="settings.siteUrl" required>
                    </div>
                  </div>
                  <div class="mb-3">
                    <label for="site-description" class="form-label">网站描述</label>
                    <textarea class="form-control" id="site-description" rows="3" v-model="settings.siteDescription" required></textarea>
                  </div>
                  <div class="row">
                    <div class="col-md-6 mb-3">
                      <label for="admin-email" class="form-label">管理员邮箱</label>
                      <input type="email" class="form-control" id="admin-email" v-model="settings.adminEmail" required>
                    </div>
                    <div class="col-md-6 mb-3">
                      <label for="contact-phone" class="form-label">联系电话</label>
                      <input type="tel" class="form-control" id="contact-phone" v-model="settings.contactPhone">
                    </div>
                  </div>
                </div>
                
                <div class="mb-4">
                  <h5 class="mb-3">上传设置</h5>
                  <div class="row">
                    <div class="col-md-6 mb-3">
                      <label for="max-file-size" class="form-label">最大文件大小 (MB)</label>
                      <input type="number" class="form-control" id="max-file-size" v-model="settings.maxFileSize" min="1" required>
                    </div>
                    <div class="col-md-6 mb-3">
                      <label for="allowed-file-types" class="form-label">允许的文件类型</label>
                      <input type="text" class="form-control" id="allowed-file-types" v-model="settings.allowedFileTypes" placeholder="例如: jpg,png,pdf,doc,docx" required>
                    </div>
                  </div>
                  <div class="mb-3">
                    <label for="upload-path" class="form-label">文件上传路径</label>
                    <input type="text" class="form-control" id="upload-path" v-model="settings.uploadPath" required>
                  </div>
                </div>
                
                <div class="mb-4">
                  <h5 class="mb-3">邮件设置</h5>
                  <div class="row">
                    <div class="col-md-6 mb-3">
                      <label for="smtp-host" class="form-label">SMTP 服务器</label>
                      <input type="text" class="form-control" id="smtp-host" v-model="settings.smtpHost">
                    </div>
                    <div class="col-md-6 mb-3">
                      <label for="smtp-port" class="form-label">SMTP 端口</label>
                      <input type="number" class="form-control" id="smtp-port" v-model="settings.smtpPort">
                    </div>
                  </div>
                  <div class="row">
                    <div class="col-md-6 mb-3">
                      <label for="smtp-username" class="form-label">SMTP 用户名</label>
                      <input type="text" class="form-control" id="smtp-username" v-model="settings.smtpUsername">
                    </div>
                    <div class="col-md-6 mb-3">
                      <label for="smtp-password" class="form-label">SMTP 密码</label>
                      <input type="password" class="form-control" id="smtp-password" v-model="settings.smtpPassword">
                    </div>
                  </div>
                  <div class="mb-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="smtp-ssl" v-model="settings.smtpSsl">
                      <label class="form-check-label" for="smtp-ssl">
                        启用 SSL
                      </label>
                    </div>
                  </div>
                </div>
                
                <div class="mb-4">
                  <h5 class="mb-3">安全设置</h5>
                  <div class="row">
                    <div class="col-md-6 mb-3">
                      <label for="session-lifetime" class="form-label">会话生命周期 (分钟)</label>
                      <input type="number" class="form-control" id="session-lifetime" v-model="settings.sessionLifetime" min="1" required>
                    </div>
                    <div class="col-md-6 mb-3">
                      <label for="max-login-attempts" class="form-label">最大登录尝试次数</label>
                      <input type="number" class="form-control" id="max-login-attempts" v-model="settings.maxLoginAttempts" min="1" required>
                    </div>
                  </div>
                  <div class="mb-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="enable-captcha" v-model="settings.enableCaptcha">
                      <label class="form-check-label" for="enable-captcha">
                        启用验证码
                      </label>
                    </div>
                  </div>
                  <div class="mb-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="enable-two-factor" v-model="settings.enableTwoFactor">
                      <label class="form-check-label" for="enable-two-factor">
                        启用双因素认证
                      </label>
                    </div>
                  </div>
                </div>
                
                <div class="mb-4">
                  <h5 class="mb-3">通知设置</h5>
                  <div class="mb-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="notify-email" v-model="settings.notifyEmail">
                      <label class="form-check-label" for="notify-email">
                        邮件通知
                      </label>
                    </div>
                  </div>
                  <div class="mb-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="notify-sms" v-model="settings.notifySms">
                      <label class="form-check-label" for="notify-sms">
                        短信通知
                      </label>
                    </div>
                  </div>
                  <div class="mb-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" id="notify-browser" v-model="settings.notifyBrowser">
                      <label class="form-check-label" for="notify-browser">
                        浏览器通知
                      </label>
                    </div>
                  </div>
                </div>
                
                <div class="text-end">
                  <button type="button" class="btn btn-secondary me-2" @click="resetSettings">重置</button>
                  <button type="submit" class="btn btn-primary">保存设置</button>
                </div>
              </form>
            </div>
          </div>
        </div>
        
        <div class="col-xl-4">
          <div class="card shadow mb-4">
            <div class="card-header py-3">
              <h6 class="m-0 font-weight-bold text-primary">系统信息</h6>
            </div>
            <div class="card-body">
              <table class="table table-sm">
                <tr>
                  <td>操作系统</td>
                  <td>{{ systemInfo.os }}</td>
                </tr>
                <tr>
                  <td>服务器环境</td>
                  <td>{{ systemInfo.serverEnv }}</td>
                </tr>
                <tr>
                  <td>PHP 版本</td>
                  <td>{{ systemInfo.phpVersion }}</td>
                </tr>
                <tr>
                  <td>数据库版本</td>
                  <td>{{ systemInfo.dbVersion }}</td>
                </tr>
                <tr>
                  <td>上传限制</td>
                  <td>{{ systemInfo.uploadLimit }}</td>
                </tr>
                <tr>
                  <td>最大执行时间</td>
                  <td>{{ systemInfo.maxExecutionTime }}</td>
                </tr>
                <tr>
                  <td>内存限制</td>
                  <td>{{ systemInfo.memoryLimit }}</td>
                </tr>
              </table>
            </div>
          </div>
          
          <div class="card shadow mb-4">
            <div class="card-header py-3">
              <h6 class="m-0 font-weight-bold text-primary">系统维护</h6>
            </div>
            <div class="card-body">
              <div class="d-grid gap-2">
                <button class="btn btn-outline-primary" @click="clearCache">
                  <i class="bi bi-arrow-clockwise"></i> 清除缓存
                </button>
                <button class="btn btn-outline-primary" @click="optimizeDatabase">
                  <i class="bi bi-speedometer2"></i> 优化数据库
                </button>
                <button class="btn btn-outline-primary" @click="backupDatabase">
                  <i class="bi bi-cloud-arrow-down"></i> 备份数据库
                </button>
                <button class="btn btn-outline-primary" @click="restoreDatabase">
                  <i class="bi bi-cloud-arrow-up"></i> 恢复数据库
                </button>
                <button class="btn btn-outline-primary" @click="generateReport">
                  <i class="bi bi-file-earmark-text"></i> 生成系统报告
                </button>
              </div>
            </div>
          </div>
          
          <div class="card shadow mb-4">
            <div class="card-header py-3">
              <h6 class="m-0 font-weight-bold text-primary">系统日志</h6>
            </div>
            <div class="card-body">
              <div class="mb-3">
                <div class="btn-group w-100" role="group">
                  <button type="button" class="btn btn-outline-primary" :class="{ active: logType === 'error' }" @click="logType = 'error'">错误日志</button>
                  <button type="button" class="btn btn-outline-primary" :class="{ active: logType === 'access' }" @click="logType = 'access'">访问日志</button>
                  <button type="button" class="btn btn-outline-primary" :class="{ active: logType === 'system' }" @click="logType = 'system'">系统日志</button>
                </div>
              </div>
              
              <div class="log-container" style="height: 300px; overflow-y: auto; background-color: #f8f9fc; padding: 10px; border-radius: 4px;">
                <div v-for="(log, index) in filteredLogs" :key="index" class="log-entry mb-2 p-2 bg-white rounded">
                  <div class="d-flex justify-content-between">
                    <span class="text-muted small">{{ log.time }}</span>
                    <span class="badge" :class="getLogTypeClass(log.type)">{{ log.type }}</span>
                  </div>
                  <div>{{ log.message }}</div>
                </div>
              </div>
              
              <div class="mt-3 text-end">
                <button class="btn btn-sm btn-outline-primary" @click="refreshLogs">刷新</button>
                <button class="btn btn-sm btn-outline-danger ms-2" @click="clearLogs">清空</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex'
  
  export default {
    name: 'SystemSettings',
    data() {
      return {
        settings: {
          siteName: '在线学习平台',
          siteUrl: 'https://example.com',
          siteDescription: '一个功能全面的在线学习平台',
          adminEmail: 'admin@example.com',
          contactPhone: '13800138000',
          maxFileSize: 10,
          allowedFileTypes: 'jpg,png,pdf,doc,docx,mp4,mp3',
          uploadPath: '/uploads',
          smtpHost: 'smtp.example.com',
          smtpPort: 587,
          smtpUsername: 'noreply@example.com',
          smtpPassword: '',
          smtpSsl: true,
          sessionLifetime: 120,
          maxLoginAttempts: 5,
          enableCaptcha: true,
          enableTwoFactor: false,
          notifyEmail: true,
          notifySms: false,
          notifyBrowser: true
        },
        systemInfo: {
          os: 'Linux Ubuntu 20.04',
          serverEnv: 'Apache/2.4.41',
          phpVersion: '7.4.3',
          dbVersion: 'MySQL 8.0.25',
          uploadLimit: '10M',
          maxExecutionTime: '30s',
          memoryLimit: '128M'
        },
        logType: 'error',
        logs: [
          {
            time: '2023-06-15 14:30:22',
            type: 'error',
            message: '数据库连接失败'
          },
          {
            time: '2023-06-15 10:15:43',
            type: 'system',
            message: '系统启动成功'
          },
          {
            time: '2023-06-14 16:22:18',
            type: 'access',
            message: '用户 admin 登录系统'
          },
          {
            time: '2023-06-14 09:45:33',
            type: 'error',
            message: '文件上传失败：文件大小超过限制'
          },
          {
            time: '2023-06-13 14:20:15',
            type: 'system',
            message: '定时任务执行完成'
          }
        ],
        originalSettings: null
      }
    },
    computed: {
      ...mapGetters('auth', ['user']),
      filteredLogs() {
        return this.logs.filter(log => log.type === this.logType)
      }
    },
    methods: {
      ...mapActions('admin', ['fetchSystemSettings', 'updateSystemSettings', 'clearSystemCache', 'optimizeSystemDatabase', 'backupSystemDatabase', 'restoreSystemDatabase', 'generateSystemReport', 'fetchSystemLogs', 'clearSystemLogs']),
      saveSettings() {
        // 保存设置
        this.updateSystemSettings(this.settings)
          .then(() => {
            this.$store.dispatch('setError', { message: '系统设置已保存', type: 'success' })
            // 保存原始设置，用于重置
            this.originalSettings = JSON.parse(JSON.stringify(this.settings))
          })
          .catch(error => {
            this.$store.dispatch('setError', { message: '保存设置失败: ' + error.message, type: 'danger' })
          })
      },
      resetSettings() {
        if (this.originalSettings) {
          this.settings = JSON.parse(JSON.stringify(this.originalSettings))
          this.$store.dispatch('setError', { message: '设置已重置', type: 'success' })
        } else {
          this.$store.dispatch('setError', { message: '没有可重置的设置', type: 'warning' })
        }
      },
      clearCache() {
        this.clearSystemCache()
          .then(() => {
            this.$store.dispatch('setError', { message: '缓存已清除', type: 'success' })
          })
          .catch(error => {
            this.$store.dispatch('setError', { message: '清除缓存失败: ' + error.message, type: 'danger' })
          })
      },
      optimizeDatabase() {
        this.optimizeSystemDatabase()
          .then(() => {
            this.$store.dispatch('setError', { message: '数据库已优化', type: 'success' })
          })
          .catch(error => {
            this.$store.dispatch('setError', { message: '优化数据库失败: ' + error.message, type: 'danger' })
          })
      },
      backupDatabase() {
        this.backupSystemDatabase()
          .then(() => {
            this.$store.dispatch('setError', { message: '数据库备份成功', type: 'success' })
          })
          .catch(error => {
            this.$store.dispatch('setError', { message: '数据库备份失败: ' + error.message, type: 'danger' })
          })
      },
      restoreDatabase() {
        this.restoreSystemDatabase()
          .then(() => {
            this.$store.dispatch('setError', { message: '数据库恢复成功', type: 'success' })
          })
          .catch(error => {
            this.$store.dispatch('setError', { message: '数据库恢复失败: ' + error.message, type: 'danger' })
          })
      },
      generateReport() {
        this.generateSystemReport()
          .then(() => {
            this.$store.dispatch('setError', { message: '系统报告已生成', type: 'success' })
          })
          .catch(error => {
            this.$store.dispatch('setError', { message: '生成系统报告失败: ' + error.message, type: 'danger' })
          })
      },
      refreshLogs() {
        this.fetchSystemLogs()
          .then(() => {
            this.$store.dispatch('setError', { message: '日志已刷新', type: 'success' })
          })
          .catch(error => {
            this.$store.dispatch('setError', { message: '刷新日志失败: ' + error.message, type: 'danger' })
          })
      },
      clearLogs() {
        this.clearSystemLogs()
          .then(() => {
            this.logs = []
            this.$store.dispatch('setError', { message: '日志已清空', type: 'success' })
          })
          .catch(error => {
            this.$store.dispatch('setError', { message: '清空日志失败: ' + error.message, type: 'danger' })
          })
      },
      getLogTypeClass(type) {
        switch(type) {
          case 'error':
            return 'bg-danger'
          case 'access':
            return 'bg-primary'
          case 'system':
            return 'bg-info'
          default:
            return 'bg-secondary'
        }
      }
    },
    mounted() {
      this.fetchSystemSettings()
        .then(settings => {
          this.settings = settings
          // 保存原始设置，用于重置
          this.originalSettings = JSON.parse(JSON.stringify(settings))
        })
        .catch(error => {
          this.$store.dispatch('setError', { message: '获取系统设置失败: ' + error.message, type: 'danger' })
        })
      
      this.fetchSystemLogs()
        .then(logs => {
          this.logs = logs
        })
        .catch(error => {
          this.$store.dispatch('setError', { message: '获取系统日志失败: ' + error.message, type: 'danger' })
        })
    }
  }
  </script>
  
  <style scoped>
  .system-settings .card {
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  }
  
  .log-entry {
    font-family: monospace;
    font-size: 0.85rem;
    border-left: 3px solid #ddd;
  }
  
  .log-entry .badge {
    font-size: 0.7rem;
  }
  </style>
  