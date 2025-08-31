<template>
    <div class="scan-study">
      <div class="row">
        <div class="col-md-8">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">扫描学习</h5>
            </div>
            <div class="card-body">
              <div class="scan-area">
                <div class="scan-placeholder" v-if="!imagePreview">
                  <div class="text-center py-5">
                    <i class="bi bi-camera fa-3x text-muted mb-3"></i>
                    <h5>上传图片或拍照</h5>
                    <p class="text-muted">支持识别教材、笔记、试卷等学习资料</p>
                    <div class="mt-3">
                      <button class="btn btn-primary me-2" @click="selectImage">
                        <i class="bi bi-image"></i> 选择图片
                      </button>
                      <button class="btn btn-outline-primary" @click="openCamera">
                        <i class="bi bi-camera"></i> 拍照
                      </button>
                    </div>
                  </div>
                </div>
                
                <div class="scan-preview" v-else>
                  <div class="preview-image">
                    <img :src="imagePreview" alt="预览">
                    <button class="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" @click="removeImage">
                      <i class="bi bi-x"></i>
                    </button>
                  </div>
                  
                  <div class="scan-actions mt-3">
                    <button class="btn btn-primary" @click="scanImage" :disabled="scanning">
                      <span v-if="scanning" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      {{ scanning ? '识别中...' : '开始识别' }}
                    </button>
                    <button class="btn btn-outline-secondary ms-2" @click="selectImage">
                      <i class="bi bi-arrow-repeat"></i> 重新选择
                    </button>
                  </div>
                </div>
                
                <input type="file" ref="fileInput" style="display: none" accept="image/*" @change="handleFileSelect">
              </div>
              
              <div v-if="scanResult" class="scan-result mt-4">
                <div class="result-header">
                  <h5>识别结果</h5>
                  <div class="result-actions">
                    <button class="btn btn-sm btn-outline-primary" @click="editResult">
                      <i class="bi bi-pencil"></i> 编辑
                    </button>
                    <button class="btn btn-sm btn-outline-success ms-2" @click="saveResult">
                      <i class="bi bi-save"></i> 保存
                    </button>
                    <button class="btn btn-sm btn-outline-secondary ms-2" @click="shareResult">
                      <i class="bi bi-share"></i> 分享
                    </button>
                  </div>
                </div>
                
                <div class="result-content">
                  <div class="result-text" v-if="!editing">
                    {{ scanResult.text }}
                  </div>
                  
                  <div class="result-edit" v-else>
                    <textarea class="form-control" rows="5" v-model="editedText"></textarea>
                    <div class="mt-2 text-end">
                      <button class="btn btn-sm btn-secondary me-2" @click="cancelEdit">取消</button>
                      <button class="btn btn-sm btn-primary" @click="saveEdit">保存</button>
                    </div>
                  </div>
                  
                  <div class="result-tags mt-3">
                    <h6>标签</h6>
                    <div class="tags-container">
                      <span class="badge bg-primary me-1" v-for="(tag, index) in scanResult.tags" :key="index">
                        {{ tag }}
                      </span>
                      <button class="btn btn-sm btn-outline-primary" @click="addTag">
                        <i class="bi bi-plus"></i> 添加
                      </button>
                    </div>
                  </div>
                  
                  <div class="result-related mt-3">
                    <h6>相关资源</h6>
                    <div class="related-resources">
                      <div class="resource-item" v-for="resource in scanResult.relatedResources" :key="resource.id">
                        <div class="resource-icon">
                          <i :class="getResourceIcon(resource.type)"></i>
                        </div>
                        <div class="resource-content">
                          <div class="resource-title">{{ resource.title }}</div>
                          <div class="resource-description">{{ resource.description }}</div>
                        </div>
                        <div class="resource-action">
                          <button class="btn btn-sm btn-outline-primary" @click="viewResource(resource)">
                            查看
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div v-if="history.length > 0" class="scan-history mt-4">
                <h5>历史记录</h5>
                <div class="history-list">
                  <div class="history-item" v-for="item in history" :key="item.id" @click="loadHistoryItem(item)">
                    <div class="history-image">
                      <img :src="item.image" alt="历史图片">
                    </div>
                    <div class="history-content">
                      <div class="history-title">{{ item.title }}</div>
                      <div class="history-meta">
                        <span class="history-date">{{ formatDate(item.date) }}</span>
                        <span class="history-type">{{ getScanTypeText(item.type) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-4">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">使用指南</h5>
            </div>
            <div class="card-body">
              <div class="guide-list">
                <div class="guide-item">
                  <div class="guide-icon">
                    <i class="bi bi-1-circle"></i>
                  </div>
                  <div class="guide-content">
                    <div class="guide-title">上传图片</div>
                    <div class="guide-description">选择或拍摄包含学习内容的图片</div>
                  </div>
                </div>
                
                <div class="guide-item">
                  <div class="guide-icon">
                    <i class="bi bi-2-circle"></i>
                  </div>
                  <div class="guide-content">
                    <div class="guide-title">AI 识别</div>
                    <div class="guide-description">系统将自动识别图片中的文字内容</div>
                  </div>
                </div>
                
                <div class="guide-item">
                  <div class="guide-icon">
                    <i class="bi bi-3-circle"></i>
                  </div>
                  <div class="guide-content">
                    <div class="guide-title">编辑保存</div>
                    <div class="guide-description">编辑识别结果并保存到学习笔记</div>
                  </div>
                </div>
                
                <div class="guide-item">
                  <div class="guide-icon">
                    <i class="bi bi-4-circle"></i>
                  </div>
                  <div class="guide-content">
                    <div class="guide-title">查看相关资源</div>
                    <div class="guide-description">系统推荐相关的学习资源</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">识别统计</h5>
            </div>
            <div class="card-body">
              <div class="stats-list">
                <div class="stat-item">
                  <div class="stat-icon bg-primary">
                    <i class="bi bi-file-earmark-text"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.totalScans }}</div>
                    <div class="stat-label">总识别次数</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-success">
                    <i class="bi bi-check-circle"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.successRate }}%</div>
                    <div class="stat-label">识别成功率</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-info">
                    <i class="bi bi-tag"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.totalTags }}</div>
                    <div class="stat-label">生成标签数</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-warning">
                    <i class="bi bi-clock-history"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.avgTime }}秒</div>
                    <div class="stat-label">平均识别时间</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">常见问题</h5>
            </div>
            <div class="card-body">
              <div class="accordion" id="faqAccordion">
                <div class="accordion-item">
                  <h2 class="accordion-header" id="faqHeading1">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqCollapse1" aria-expanded="false" aria-controls="faqCollapse1">
                      支持哪些图片格式？
                    </button>
                  </h2>
                  <div id="faqCollapse1" class="accordion-collapse collapse" aria-labelledby="faqHeading1" data-bs-parent="#faqAccordion">
                    <div class="accordion-body">
                      目前支持 JPG、PNG、BMP 等常见图片格式。为保证识别效果，建议使用清晰度较高的图片。
                    </div>
                  </div>
                </div>
                
                <div class="accordion-item">
                  <h2 class="accordion-header" id="faqHeading2">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqCollapse2" aria-expanded="false" aria-controls="faqCollapse2">
                      如何提高识别准确率？
                    </button>
                  </h2>
                  <div id="faqCollapse2" class="accordion-collapse collapse" aria-labelledby="faqHeading2" data-bs-parent="#faqAccordion">
                    <div class="accordion-body">
                      1. 确保图片清晰，文字可读；<br>
                      2. 避免图片中有过多干扰元素；<br>
                      3. 尽量使用正面拍摄的图片；<br>
                      4. 确保光线充足。
                    </div>
                  </div>
                </div>
                
                <div class="accordion-item">
                  <h2 class="accordion-header" id="faqHeading3">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqCollapse3" aria-expanded="false" aria-controls="faqCollapse3">
                      识别结果可以编辑吗？
                    </button>
                  </h2>
                  <div id="faqCollapse3" class="accordion-collapse collapse" aria-labelledby="faqHeading3" data-bs-parent="#faqAccordion">
                    <div class="accordion-body">
                      可以的，识别结果支持编辑。您可以修改识别出的文字内容，并添加标签，然后保存到学习笔记中。
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 添加标签模态框 -->
      <div class="modal fade" id="addTagModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">添加标签</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="mb-3">
                <label for="tag-input" class="form-label">标签名称</label>
                <input type="text" class="form-control" id="tag-input" v-model="newTag" placeholder="请输入标签名称">
              </div>
              
              <div class="mb-3">
                <label class="form-label">常用标签</label>
                <div class="tag-suggestions">
                  <span class="badge bg-primary me-1 mb-1" v-for="tag in suggestedTags" :key="tag" @click="selectSuggestedTag(tag)">
                    {{ tag }}
                  </span>
                </div>
              </div>
              
              <div class="text-end">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
                <button type="button" class="btn btn-primary" @click="addTag">添加</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapActions } from 'vuex'
  
  export default {
    name: 'ScanStudy',
    data() {
      return {
        imagePreview: '',
        scanning: false,
        scanResult: null,
        editing: false,
        editedText: '',
        newTag: '',
        suggestedTags: ['数学', '物理', '化学', '生物', '历史', '地理', '政治', '英语'],
        stats: {
          totalScans: 24,
          successRate: 92,
          totalTags: 18,
          avgTime: 3.5
        },
        history: [
          {
            id: 1,
            title: '微积分公式',
            image: 'https://picsum.photos/seed/scan1/100/100.jpg',
            date: new Date(Date.now() - 86400000), // 1天前
            type: 'formula'
          },
          {
            id: 2,
            title: '线性代数笔记',
            image: 'https://picsum.photos/seed/scan2/100/100.jpg',
            date: new Date(Date.now() - 172800000), // 2天前
            type: 'note'
          },
          {
            id: 3,
            title: '物理公式汇总',
            image: 'https://picsum.photos/seed/scan3/100/100.jpg',
            date: new Date(Date.now() - 259200000), // 3天前
            type: 'formula'
          }
        ]
      }
    },
    methods: {
      ...mapActions('study', ['scanImage', 'saveScanResult']),
      selectImage() {
        this.$refs.fileInput.click()
      },
      handleFileSelect(event) {
        const file = event.target.files[0]
        if (!file) return
        
        // 检查文件类型
        if (!file.type.startsWith('image/')) {
          this.$store.dispatch('setError', { message: '请选择图片文件', type: 'warning' })
          return
        }
        
        // 检查文件大小
        if (file.size > 5 * 1024 * 1024) {
          this.$store.dispatch('setError', { message: '图片大小不能超过5MB', type: 'warning' })
          return
        }
        
        // 预览图片
        const reader = new FileReader()
        reader.onload = (e) => {
          this.imagePreview = e.target.result
          this.scanResult = null
        }
        reader.readAsDataURL(file)
      },
      openCamera() {
        // 这里应该调用摄像头API
        this.$store.dispatch('setError', { message: '摄像头功能正在开发中', type: 'info' })
      },
      removeImage() {
        this.imagePreview = ''
        this.scanResult = null
      },
      async scanImage() {
        if (!this.imagePreview) {
          this.$store.dispatch('setError', { message: '请先选择图片', type: 'warning' })
          return
        }
        
        this.scanning = true
        
        try {
          // 模拟扫描过程
          setTimeout(() => {
            this.scanResult = {
              text: '导数是函数在某一点的变化率，表示函数图像在该点的切线斜率。导数的基本计算方法有：定义法、公式法、复合函数求导法则等。',
              tags: ['数学', '微积分', '导数'],
              relatedResources: [
                {
                  id: 1,
                  type: 'course',
                  title: '高等数学',
                  description: '微积分基础课程，涵盖极限、导数、积分等核心概念'
                },
                {
                  id: 2,
                  type: 'note',
                  title: '导数学习笔记',
                  description: '导数的定义、求导法则、高阶导数等详细笔记'
                }
              ]
            }
            
            this.scanning = false
            this.$store.dispatch('setError', { message: '识别成功', type: 'success' })
          }, 2000)
        } catch (error) {
          console.error('扫描失败:', error)
          this.scanning = false
          this.$store.dispatch('setError', { message: '扫描失败，请重试', type: 'danger' })
        }
      },
      editResult() {
        this.editedText = this.scanResult.text
        this.editing = true
      },
      cancelEdit() {
        this.editing = false
      },
      saveEdit() {
        this.scanResult.text = this.editedText
        this.editing = false
        this.$store.dispatch('setError', { message: '已保存修改', type: 'success' })
      },
      async saveResult() {
        try {
          await this.saveScanResult({
            text: this.scanResult.text,
            tags: this.scanResult.tags,
            image: this.imagePreview
          })
          
          this.$store.dispatch('setError', { message: '已保存到学习笔记', type: 'success' })
        } catch (error) {
          console.error('保存失败:', error)
          this.$store.dispatch('setError', { message: '保存失败', type: 'danger' })
        }
      },
      shareResult() {
        // 分享功能
        this.$store.dispatch('setError', { message: '分享功能正在开发中', type: 'info' })
      },
      addTag() {
        if (!this.newTag.trim()) {
          this.$store.dispatch('setError', { message: '请输入标签名称', type: 'warning' })
          return
        }
        
        if (this.scanResult.tags.includes(this.newTag)) {
          this.$store.dispatch('setError', { message: '标签已存在', type: 'warning' })
          return
        }
        
        this.scanResult.tags.push(this.newTag)
        this.newTag = ''
        
        // 关闭模态框
        const modal = bootstrap.Modal.getInstance(document.getElementById('addTagModal'))
        modal.hide()
      },
      selectSuggestedTag(tag) {
        this.newTag = tag
      },
      viewResource(resource) {
        // 查看资源
        if (resource.type === 'course') {
          this.$router.push(`/courses/${resource.id}`)
        } else if (resource.type === 'note') {
          this.$store.dispatch('setError', { message: '查看笔记功能正在开发中', type: 'info' })
        }
      },
      loadHistoryItem(item) {
        // 加载历史记录
        this.imagePreview = item.image
        this.scanResult = {
          text: '这是历史记录的识别结果',
          tags: item.tags || [],
          relatedResources: []
        }
      },
      getScanTypeText(type) {
        switch (type) {
          case 'formula':
            return '公式'
          case 'note':
            return '笔记'
          case 'textbook':
            return '教材'
          case 'exam':
            return '试卷'
          default:
            return '其他'
        }
      },
      formatDate(date) {
        if (!date) return ''
        
        const d = new Date(date)
        return `${d.getMonth() + 1}月${d.getDate()}日`
      },
      getResourceIcon(type) {
        switch (type) {
          case 'course':
            return 'bi bi-book text-primary'
          case 'note':
            return 'bi bi-journal-text text-success'
          default:
            return 'bi bi-file-earmark text-info'
        }
      }
    }
  }
  </script>
  
  <style scoped>
  .scan-study .card
  .card {
  box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
}

.scan-area {
  background-color: #f8f9fc;
  border-radius: 0.35rem;
  padding: 1.5rem;
  text-align: center;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.scan-preview {
  text-align: center;
}

.preview-image {
  position: relative;
  display: inline-block;
  max-width: 100%;
}

.preview-image img {
  max-width: 100%;
  max-height: 400px;
  border-radius: 0.35rem;
}

.scan-actions {
  margin-top: 1rem;
}

.scan-result {
  border-top: 1px solid #e3e6f0;
  padding-top: 1.5rem;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.result-actions {
  display: flex;
  gap: 0.5rem;
}

.result-text {
  background-color: #f8f9fc;
  border-radius: 0.35rem;
  padding: 1rem;
  text-align: left;
  white-space: pre-wrap;
}

.result-edit textarea {
  resize: vertical;
}

.result-tags h6,
.result-related h6 {
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.related-resources {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.resource-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background-color: #f8f9fc;
  border-radius: 0.35rem;
}

.resource-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #eaecf4;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
}

.resource-content {
  flex-grow: 1;
}

.resource-title {
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.resource-description {
  font-size: 0.9rem;
  color: #6c757d;
}

.scan-history h5 {
  font-weight: 600;
  margin-bottom: 1rem;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.history-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background-color: #f8f9fc;
  border-radius: 0.35rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.history-item:hover {
  background-color: #e9ecef;
}

.history-image {
  width: 60px;
  height: 60px;
  border-radius: 0.35rem;
  overflow: hidden;
  margin-right: 1rem;
}

.history-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.history-content {
  flex-grow: 1;
}

.history-title {
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.history-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.8rem;
  color: #6c757d;
}

.guide-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.guide-item {
  display: flex;
  align-items: flex-start;
}

.guide-icon {
  margin-right: 1rem;
  font-size: 1.5rem;
  color: #4e73df;
}

.guide-content {
  flex-grow: 1;
}

.guide-title {
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.guide-description {
  font-size: 0.9rem;
  color: #6c757d;
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat-item {
  display: flex;
  align-items: center;
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  color: white;
}

.stat-icon.bg-primary {
  background-color: #4e73df;
}

.stat-icon.bg-success {
  background-color: #1cc88a;
}

.stat-icon.bg-info {
  background-color: #36b9cc;
}

.stat-icon.bg-warning {
  background-color: #f6c23e;
}

.stat-content {
  flex-grow: 1;
}

.stat-value {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
}

.stat-label {
  font-size: 0.9rem;
  color: #6c757d;
}

.accordion-button:not(.collapsed) {
  background-color: #4e73df;
  color: white;
}

.accordion-button:focus {
  box-shadow: none;
}

.tag-suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag-suggestions .badge {
  cursor: pointer;
  transition: background-color 0.2s;
}

.tag-suggestions .badge:hover {
  background-color: #2e59d9;
}
</style>
