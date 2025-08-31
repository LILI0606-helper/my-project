<template>
    <div class="user-management">
      <h1 class="h2 mb-4">用户管理</h1>
      
      <div class="card mb-4">
        <div class="card-header">
          <div class="row align-items-center">
            <div class="col-md-6">
              <h5 class="mb-0">用户列表</h5>
            </div>
            <div class="col-md-6 text-end">
              <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addUserModal">
                <i class="bi bi-plus-circle"></i> 添加用户
              </button>
            </div>
          </div>
        </div>
        <div class="card-body">
          <div class="row mb-3">
            <div class="col-md-6">
              <div class="input-group">
                <input type="text" class="form-control" placeholder="搜索用户..." v-model="searchQuery">
                <button class="btn btn-outline-secondary" type="button">
                  <i class="bi bi-search"></i>
                </button>
              </div>
            </div>
            <div class="col-md-6 text-end">
              <div class="btn-group" role="group">
                <button type="button" class="btn btn-outline-secondary" :class="{ active: activeFilter === 'all' }" @click="activeFilter = 'all'">全部</button>
                <button type="button" class="btn btn-outline-secondary" :class="{ active: activeFilter === 'active' }" @click="activeFilter = 'active'">活跃</button>
                <button type="button" class="btn btn-outline-secondary" :class="{ active: activeFilter === 'inactive' }" @click="activeFilter = 'inactive'">未激活</button>
                <button type="button" class="btn btn-outline-secondary" :class="{ active: activeFilter === 'admin' }" @click="activeFilter = 'admin'">管理员</button>
              </div>
            </div>
          </div>
          
          <div class="table-responsive">
            <table class="table table-bordered" width="100%" cellspacing="0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>用户名</th>
                  <th>邮箱</th>
                  <th>角色</th>
                  <th>注册时间</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in filteredUsers" :key="user.id">
                  <td>{{ user.id }}</td>
                  <td>{{ user.username }}</td>
                  <td>{{ user.email }}</td>
                  <td>
                    <span class="badge bg-primary" v-if="user.role === 'admin'">管理员</span>
                    <span class="badge bg-secondary" v-else>普通用户</span>
                  </td>
                  <td>{{ user.registerDate }}</td>
                  <td>
                    <span class="badge bg-success" v-if="user.status === 'active'">活跃</span>
                    <span class="badge bg-secondary" v-else>未激活</span>
                  </td>
                  <td>
                    <div class="btn-group" role="group">
                      <button class="btn btn-sm btn-outline-primary" @click="editUser(user)">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-danger" @click="confirmDelete(user)">
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <nav aria-label="Page navigation" class="mt-4">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <a class="page-link" href="#" @click.prevent="currentPage--">上一页</a>
              </li>
              <li class="page-item" v-for="page in totalPages" :key="page" :class="{ active: currentPage === page }">
                <a class="page-link" href="#" @click.prevent="currentPage = page">{{ page }}</a>
              </li>
              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <a class="page-link" href="#" @click.prevent="currentPage++">下一页</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      
      <!-- 添加用户模态框 -->
      <div class="modal fade" id="addUserModal" tabindex="-1" aria-labelledby="addUserModalLabel" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="addUserModalLabel">添加新用户</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="addUser">
                <div class="mb-3">
                  <label for="username" class="form-label">用户名</label>
                  <input type="text" class="form-control" id="username" v-model="newUser.username" required>
                </div>
                <div class="mb-3">
                  <label for="email" class="form-label">邮箱</label>
                  <input type="email" class="form-control" id="email" v-model="newUser.email" required>
                </div>
                <div class="mb-3">
                  <label for="password" class="form-label">密码</label>
                  <input type="password" class="form-control" id="password" v-model="newUser.password" required>
                </div>
                <div class="mb-3">
                  <label for="role" class="form-label">角色</label>
                  <select class="form-select" id="role" v-model="newUser.role">
                    <option value="user">普通用户</option>
                    <option value="admin">管理员</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label for="status" class="form-label">状态</label>
                  <select class="form-select" id="status" v-model="newUser.status">
                    <option value="active">活跃</option>
                    <option value="inactive">未激活</option>
                  </select>
                </div>
                <div class="text-end">
                  <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">取消</button>
                  <button type="submit" class="btn btn-primary">添加</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 编辑用户模态框 -->
      <div class="modal fade" id="editUserModal" tabindex="-1" aria-labelledby="editUserModalLabel" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="editUserModalLabel">编辑用户</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="updateUser">
                <div class="mb-3">
                  <label for="edit-username" class="form-label">用户名</label>
                  <input type="text" class="form-control" id="edit-username" v-model="editingUser.username" required>
                </div>
                <div class="mb-3">
                  <label for="edit-email" class="form-label">邮箱</label>
                  <input type="email" class="form-control" id="edit-email" v-model="editingUser.email" required>
                </div>
                <div class="mb-3">
                  <label for="edit-role" class="form-label">角色</label>
                  <select class="form-select" id="edit-role" v-model="editingUser.role">
                    <option value="user">普通用户</option>
                    <option value="admin">管理员</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label for="edit-status" class="form-label">状态</label>
                  <select class="form-select" id="edit-status" v-model="editingUser.status">
                    <option value="active">活跃</option>
                    <option value="inactive">未激活</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label for="edit-password" class="form-label">新密码 (留空表示不修改)</label>
                  <input type="password" class="form-control" id="edit-password" v-model="editingUser.password">
                </div>
                <div class="text-end">
                  <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal">取消</button>
                  <button type="submit" class="btn btn-primary">保存</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 删除确认模态框 -->
      <div class="modal fade" id="deleteUserModal" tabindex="-1" aria-labelledby="deleteUserModalLabel" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="deleteUserModalLabel">确认删除</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <p>确定要删除用户 <strong>{{ deletingUser.username }}</strong> 吗？此操作不可撤销。</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
              <button type="button" class="btn btn-danger" @click="deleteUser">确认删除</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { mapGetters, mapActions } from 'vuex'
  import { Modal } from 'bootstrap'
  
  export default {
    name: 'UserManagement',
    data() {
      return {
        searchQuery: '',
        activeFilter: 'all',
        currentPage: 1,
        totalPages: 5,
        users: [
          {
            id: 1,
            username: 'admin',
            email: 'admin@example.com',
            role: 'admin',
            registerDate: '2023-01-01',
            status: 'active'
          },
          {
            id: 2,
            username: 'user001',
            email: 'user001@example.com',
            role: 'user',
            registerDate: '2023-02-15',
            status: 'active'
          },
          {
            id: 3,
            username: 'user002',
            email: 'user002@example.com',
            role: 'user',
            registerDate: '2023-03-10',
            status: 'active'
          },
          {
            id: 4,
            username: 'user003',
            email: 'user003@example.com',
            role: 'user',
            registerDate: '2023-04-05',
            status: 'inactive'
          },
          {
            id: 5,
            username: 'teacher001',
            email: 'teacher001@example.com',
            role: 'user',
            registerDate: '2023-04-20',
            status: 'active'
          }
        ],
        newUser: {
          username: '',
          email: '',
          password: '',
          role: 'user',
          status: 'active'
        },
        editingUser: {
          id: null,
          username: '',
          email: '',
          password: '',
          role: 'user',
          status: 'active'
        },
        deletingUser: {
          id: null,
          username: ''
        },
        addUserModal: null,
        editUserModal: null,
        deleteUserModal: null
      }
    },
    computed: {
      ...mapGetters('auth', ['user']),
      filteredUsers() {
        let result = this.users
        
        // 根据筛选条件过滤
        if (this.activeFilter !== 'all') {
          if (this.activeFilter === 'admin') {
            result = result.filter(user => user.role === 'admin')
          } else {
            result = result.filter(user => user.status === this.activeFilter)
          }
        }
        
        // 根据搜索词过滤
        if (this.searchQuery) {
          const query = this.searchQuery.toLowerCase()
          result = result.filter(user => 
            user.username.toLowerCase().includes(query) || 
            user.email.toLowerCase().includes(query)
          )
        }
        
        return result
      }
    },
    methods: {
      ...mapActions('admin', ['fetchUsers', 'createUser', 'updateUserData', 'deleteUserData']),
      addUser() {
        // 模拟添加用户
        const newId = Math.max(...this.users.map(u => u.id)) + 1
        this.users.push({
          id: newId,
          username: this.newUser.username,
          email: this.newUser.email,
          role: this.newUser.role,
          registerDate: new Date().toISOString().split('T')[0],
          status: this.newUser.status
        })
        
        // 重置表单
        this.newUser = {
          username: '',
          email: '',
          password: '',
          role: 'user',
          status: 'active'
        }
        
        // 关闭模态框
        this.addUserModal.hide()
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '用户添加成功', type: 'success' })
      },
      editUser(user) {
        this.editingUser = { ...user, password: '' }
        this.editUserModal.show()
      },
      updateUser() {
        // 查找用户索引
        const index = this.users.findIndex(u => u.id === this.editingUser.id)
        
        if (index !== -1) {
          // 更新用户数据
          this.users[index] = {
            ...this.users[index],
            username: this.editingUser.username,
            email: this.editingUser.email,
            role: this.editingUser.role,
            status: this.editingUser.status
          }
          
          // 如果提供了新密码，则更新密码
          if (this.editingUser.password) {
            // 这里应该调用API更新密码
            console.log('更新密码:', this.editingUser.password)
          }
          
          // 关闭模态框
          this.editUserModal.hide()
          
          // 显示成功消息
          this.$store.dispatch('setError', { message: '用户更新成功', type: 'success' })
        }
      },
      confirmDelete(user) {
        this.deletingUser = {
          id: user.id,
          username: user.username
        }
        this.deleteUserModal.show()
      },
      deleteUser() {
        // 从用户列表中删除
        this.users = this.users.filter(u => u.id !== this.deletingUser.id)
        
        // 关闭模态框
        this.deleteUserModal.hide()
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '用户删除成功', type: 'success' })
      }
    },
    mounted() {
      this.fetchUsers()
      
      // 初始化模态框
      this.addUserModal = new Modal(document.getElementById('addUserModal'))
      this.editUserModal = new Modal(document.getElementById('editUserModal'))
      this.deleteUserModal = new Modal(document.getElementById('deleteUserModal'))
    }
  }
  </script>
  
  <style scoped>
  .user-management .card {
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  }
  
  .btn-group .btn {
    border-radius: 0.35rem;
  }
  
  .btn-group .btn:first-child {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  
  .btn-group .btn:last-child {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
  
  .btn-group .btn:not(:first-child):not(:last-child) {
    border-radius: 0;
  }
  </style>
  