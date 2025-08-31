<template>
    <div class="favorites-notes">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h5>{{ type === 'favorites' ? '收藏内容' : '学习笔记' }}</h5>
        <div>
          <div class="btn-group" role="group">
            <button type="button" class="btn btn-outline-primary" :class="{ active: viewMode === 'grid' }" @click="viewMode = 'grid'">
              <i class="bi bi-grid-3x3-gap"></i>
            </button>
            <button type="button" class="btn btn-outline-primary" :class="{ active: viewMode === 'list' }" @click="viewMode = 'list'">
              <i class="bi bi-list"></i>
            </button>
          </div>
        </div>
      </div>
      
      <div v-if="items.length === 0" class="empty-state">
        <div class="text-center py-5">
          <i :class="type === 'favorites' ? 'bi bi-heart' : 'bi bi-journal-text'" class="fa-3x text-muted mb-3"></i>
          <h5>{{ type === 'favorites' ? '暂无收藏内容' : '暂无学习笔记' }}</h5>
          <p class="text-muted">{{ type === 'favorites' ? '收藏感兴趣的内容，方便以后查看' : '记录学习过程中的重要知识点' }}</p>
        </div>
      </div>
      
      <div v-else>
        <!-- 网格视图 -->
        <div v-if="viewMode === 'grid'" class="row">
          <div class="col-md-4 col-sm-6 mb-4" v-for="item in paginatedItems" :key="item.id">
            <div class="item-card" @click="handleItemClick(item)">
              <div class="item-image" v-if="item.image">
                <img :src="item.image" :alt="item.title">
              </div>
              <div class="item-icon" v-else>
                <i :class="getItemIcon(item.type)"></i>
              </div>
              <div class="item-content">
                <h6 class="item-title">{{ item.title }}</h6>
                <p class="item-description">{{ item.description }}</p>
                <div class="item-meta">
                  <span class="item-type">{{ getItemTypeText(item.type) }}</span>
                  <span class="item-date">{{ formatDate(item.date) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 列表视图 -->
        <div v-else class="list-view">
          <div class="list-group">
            <a href="#" class="list-group-item list-group-item-action" v-for="item in paginatedItems" :key="item.id" @click.prevent="handleItemClick(item)">
              <div class="d-flex">
                <div class="item-icon me-3">
                  <i :class="getItemIcon(item.type)"></i>
                </div>
                <div class="flex-grow-1">
                  <div class="d-flex justify-content-between">
                    <h6 class="mb-1">{{ item.title }}</h6>
                    <small class="text-muted">{{ formatDate(item.date) }}</small>
                  </div>
                  <p class="mb-1">{{ item.description }}</p>
                  <div>
                    <span class="badge bg-secondary me-1">{{ getItemTypeText(item.type) }}</span>
                    <span class="badge bg-info" v-if="item.course">{{ item.course }}</span>
                  </div>
                </div>
                <div class="item-actions">
                  <button class="btn btn-sm btn-outline-danger" @click.stop="removeItem(item)">
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </a>
          </div>
        </div>
        
        <!-- 分页 -->
        <Pagination 
          v-if="totalPages > 1"
          :current-page="currentPage"
          :total-pages="totalPages"
          @page-changed="handlePageChange"
        />
      </div>
      
      <!-- 删除确认模态框 -->
      <div class="modal fade" id="deleteConfirmModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">确认删除</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <p>确定要删除{{ type === 'favorites' ? '收藏' : '笔记' }} <strong>{{ selectedItem ? selectedItem.title : '' }}</strong> 吗？此操作不可撤销。</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
              <button type="button" class="btn btn-danger" @click="confirmDelete">确认删除</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapActions } from 'vuex'
  import Pagination from '@/components/common/Pagination.vue'
  import { Modal } from 'bootstrap'
  
  export default {
    name: 'FavoritesNotes',
    components: {
      Pagination
    },
    props: {
      items: {
        type: Array,
        required: true
      },
      type: {
        type: String,
        required: true,
        validator: value => ['favorites', 'notes'].includes(value)
      }
    },
    data() {
      return {
        viewMode: 'grid',
        currentPage: 1,
        itemsPerPage: 6,
        selectedItem: null,
        deleteConfirmModal: null
      }
    },
    computed: {
      totalPages() {
        return Math.ceil(this.items.length / this.itemsPerPage)
      },
      paginatedItems() {
        const start = (this.currentPage - 1) * this.itemsPerPage
        const end = start + this.itemsPerPage
        return this.items.slice(start, end)
      }
    },
    methods: {
      ...mapActions('profile', ['removeFavorite', 'removeNote']),
      getItemIcon(type) {
        if (this.type === 'favorites') {
          switch (type) {
            case 'course':
              return 'bi bi-book text-primary'
            case 'note':
              return 'bi bi-journal-text text-success'
            default:
              return 'bi bi-bookmark text-warning'
          }
        } else {
          return 'bi bi-journal-text text-primary'
        }
      },
      getItemTypeText(type) {
        if (this.type === 'favorites') {
          switch (type) {
            case 'course':
              return '课程'
            case 'note':
              return '笔记'
            default:
              return '其他'
          }
        } else {
          return '笔记'
        }
      },
      formatDate(date) {
        if (!date) return ''
        
        const d = new Date(date)
        const now = new Date()
        
        // 如果是今天的消息，只显示时间
        if (d.toDateString() === now.toDateString()) {
          return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        
        // 如果是昨天的消息，显示"昨天"
        const yesterday = new Date(now)
        yesterday.setDate(yesterday.getDate() - 1)
        if (d.toDateString() === yesterday.toDateString()) {
          return '昨天'
        }
        
        // 如果是本周的消息，显示星期几
        const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
        const dayOfWeek = days[d.getDay()]
        const weekAgo = new Date(now)
        weekAgo.setDate(weekAgo.getDate() - 7)
        if (d > weekAgo) {
          return dayOfWeek
        }
        
        // 如果是更早的消息，显示日期
        return `${d.getMonth() + 1}月${d.getDate()}日`
      },
      handleItemClick(item) {
        this.$emit('item-click', item)
      },
      removeItem(item) {
        this.selectedItem = item
        this.deleteConfirmModal.show()
      },
      async confirmDelete() {
        if (!this.selectedItem) return
        
        try {
          if (this.type === 'favorites') {
            await this.removeFavorite(this.selectedItem.id)
          } else {
            await this.removeNote(this.selectedItem.id)
          }
          
          // 关闭模态框
          this.deleteConfirmModal.hide()
          
          // 显示成功消息
          this.$store.dispatch('setError', { 
            message: `${this.type === 'favorites' ? '收藏' : '笔记'}已删除`, 
            type: 'success' 
          })
        } catch (error) {
          console.error('删除失败:', error)
          this.$store.dispatch('setError', { 
            message: `删除${this.type === 'favorites' ? '收藏' : '笔记'}失败`, 
            type: 'danger' 
          })
        }
      },
      handlePageChange(page) {
        this.currentPage = page
      }
    },
    mounted() {
      // 初始化模态框
      this.deleteConfirmModal = new Modal(document.getElementById('deleteConfirmModal'))
    }
  }
  </script>
  
  <style scoped>
  .favorites-notes .item-card {
    background-color: #fff;
    border-radius: 0.35rem;
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
    overflow: hidden;
    transition: transform 0.3s ease;
    height: 100%;
    cursor: pointer;
  }
  
  .favorites-notes .item-card:hover {
    transform: translateY(-5px);
  }
  
  .item-image {
    height: 150px;
    overflow: hidden;
  }
  
  .item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .item-icon {
    height: 150px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f8f9fc;
    font-size: 3rem;
    color: #4e73df;
  }
  
  .item-content {
    padding: 1rem;
  }
  
  .item-title {
    font-weight: 600;
    margin-bottom: 0.5rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .item-description {
    font-size: 0.9rem;
    color: #6c757d;
    margin-bottom: 0.5rem;
    display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  }
  
  .item-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    color: #6c757d;
  }
  
  .item-type {
    padding: 0.1rem 0.5rem;
    background-color: #e9ecef;
    border-radius: 0.25rem;
  }
  
  .list-view .list-group-item {
    border-left: none;
    border-right: none;
  }
  
  .list-view .list-group-item:first-child {
    border-top: none;
  }
  
  .list-view .list-group-item:last-child {
    border-bottom: none;
  }
  
  .list-view .item-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: #f8f9fc;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
  }
  
  .empty-state {
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f8f9fc;
    border-radius: 0.35rem;
  }
  </style>
  