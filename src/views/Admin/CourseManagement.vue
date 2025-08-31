<template>
  <div>
    <v-card>
      <v-card-title class="d-flex align-center justify-space-between">
        <span>课程管理</span>
        <v-btn color="primary" @click="openAddCourseDialog">
          <v-icon left>mdi-plus</v-icon>
          添加课程
        </v-btn>
      </v-card-title>
      
      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="searchQuery"
              label="搜索课程"
              prepend-inner-icon="mdi-magnify"
              clearable
              outlined
              dense
              @keyup.enter="searchCourses"
            ></v-text-field>
          </v-col>
          
          <v-col cols="12" md="3">
            <v-select
              v-model="selectedCategory"
              :items="categories"
              item-text="name"
              item-value="id"
              label="课程分类"
              clearable
              outlined
              dense
              @change="searchCourses"
            ></v-select>
          </v-col>
          
          <v-col cols="12" md="3">
            <v-select
              v-model="selectedStatus"
              :items="statusOptions"
              label="课程状态"
              clearable
              outlined
              dense
              @change="searchCourses"
            ></v-select>
          </v-col>
          
          <v-col cols="12" md="2">
            <v-btn color="primary" block @click="searchCourses">
              搜索
            </v-btn>
          </v-col>
        </v-row>
        
        <v-data-table
          :headers="headers"
          :items="courses"
          :options.sync="options"
          :server-items-length="totalCourses"
          :loading="loading"
          class="elevation-1"
        >
          <template v-slot:item.thumbnail="{ item }">
            <v-img
              :src="item.thumbnail || 'https://picsum.photos/seed/course/100/60.jpg'"
              :alt="item.title"
              max-width="100"
              max-height="60"
              contain
            ></v-img>
          </template>
          
          <template v-slot:item.category="{ item }">
            <v-chip color="primary" small>
              {{ item.category ? item.category.name : '未分类' }}
            </v-chip>
          </template>
          
          <template v-slot:item.status="{ item }">
            <v-chip :color="getStatusColor(item.status)" small>
              {{ getStatusText(item.status) }}
            </v-chip>
          </template>
          
          <template v-slot:item.price="{ item }">
            ¥{{ item.price.toFixed(2) }}
          </template>
          
          <template v-slot:item.enrollments="{ item }">
            {{ item.enrollments || 0 }}
          </template>
          
          <template v-slot:item.actions="{ item }">
            <v-icon small class="mr-2" @click="editCourse(item)">
              mdi-pencil
            </v-icon>
            <v-icon small @click="deleteCourse(item)">
              mdi-delete
            </v-icon>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
    
    <!-- 添加/编辑课程对话框 -->
    <v-dialog v-model="courseDialog" max-width="800px" persistent>
      <v-card>
        <v-card-title>
          <span class="text-h5">{{ isEditing ? '编辑课程' : '添加课程' }}</span>
        </v-card-title>
        
        <v-card-text>
          <v-form ref="courseForm" v-model="validForm" lazy-validation>
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="currentCourse.title"
                  :rules="[rules.required]"
                  label="课程标题"
                  required
                  outlined
                  dense
                ></v-text-field>
              </v-col>
              
              <v-col cols="12" md="6">
                <v-select
                  v-model="currentCourse.categoryId"
                  :items="categories"
                  item-text="name"
                  item-value="id"
                  :rules="[rules.required]"
                  label="课程分类"
                  required
                  outlined
                  dense
                ></v-select>
              </v-col>
              
              <v-col cols="12" md="6">
                <v-text-field
                  v-model.number="currentCourse.price"
                  :rules="[rules.required, rules.number]"
                  label="课程价格"
                  type="number"
                  prefix="¥"
                  required
                  outlined
                  dense
                ></v-text-field>
              </v-col>
              
              <v-col cols="12" md="6">
                <v-select
                  v-model="currentCourse.status"
                  :items="statusOptions"
                  :rules="[rules.required]"
                  label="课程状态"
                  required
                  outlined
                  dense
                ></v-select>
              </v-col>
              
              <v-col cols="12">
                <v-textarea
                  v-model="currentCourse.description"
                  :rules="[rules.required]"
                  label="课程描述"
                  required
                  outlined
                  dense
                  rows="3"
                ></v-textarea>
              </v-col>
              
              <v-col cols="12">
                <v-textarea
                  v-model="currentCourse.objectives"
                  label="学习目标"
                  outlined
                  dense
                  rows="2"
                ></v-textarea>
              </v-col>
              
              <v-col cols="12">
                <v-file-input
                  v-model="thumbnailFile"
                  label="课程缩略图"
                  prepend-icon="mdi-camera"
                  accept="image/*"
                  outlined
                  dense
                  show-size
                ></v-file-input>
              </v-col>
              
              <v-col cols="12">
                <v-file-input
                  v-model="videoFile"
                  label="课程预览视频"
                  prepend-icon="mdi-video"
                  accept="video/*"
                  outlined
                  dense
                  show-size
                ></v-file-input>
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="closeCourseDialog">
            取消
          </v-btn>
          <v-btn color="blue darken-1" text @click="saveCourse" :disabled="!validForm">
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    
    <!-- 删除确认对话框 -->
    <v-dialog v-model="deleteDialog" max-width="400px">
      <v-card>
        <v-card-title class="text-h5">确认删除</v-card-title>
        <v-card-text>
          您确定要删除课程 "{{ selectedCourse.title }}" 吗？此操作不可撤销。
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="deleteDialog = false">取消</v-btn>
          <v-btn color="red darken-1" text @click="confirmDelete">删除</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'AdminCourses',
  data() {
    return {
      searchQuery: '',
      selectedCategory: '',
      selectedStatus: '',
      statusOptions: [
        { text: '草稿', value: 'draft' },
        { text: '已发布', value: 'published' },
        { text: '已下架', value: 'unpublished' }
      ],
      categories: [],
      headers: [
        { text: '缩略图', value: 'thumbnail', sortable: false },
        { text: '课程标题', value: 'title' },
        { text: '分类', value: 'category', sortable: false },
        { text: '状态', value: 'status' },
        { text: '价格', value: 'price' },
        { text: '报名人数', value: 'enrollments' },
        { text: '创建时间', value: 'createdAt' },
        { text: '操作', value: 'actions', sortable: false }
      ],
      courses: [],
      totalCourses: 0,
      loading: false,
      options: {
        page: 1,
        itemsPerPage: 10,
        sortBy: ['createdAt'],
        sortDesc: [true]
      },
      
      // 课程表单相关
      courseDialog: false,
      validForm: true,
      isEditing: false,
      currentCourse: {
        id: null,
        title: '',
        categoryId: null,
        price: 0,
        status: 'draft',
        description: '',
        objectives: '',
        thumbnail: '',
        video: ''
      },
      thumbnailFile: null,
      videoFile: null,
      rules: {
        required: value => !!value || '必填项',
        number: value => !isNaN(value) || '请输入有效的数字'
      },
      
      // 删除确认相关
      deleteDialog: false,
      selectedCourse: {}
    }
  },
  watch: {
    options: {
      handler() {
        this.fetchCourses()
      },
      deep: true
    }
  },
  mounted() {
    this.fetchCourses()
    this.fetchCategories()
  },
  methods: {
    ...mapActions({
      fetchCoursesList: 'admin/fetchCourses',
      createCourse: 'admin/createCourse',
      updateCourse: 'admin/updateCourse',
      deleteCourseById: 'admin/deleteCourse',
      fetchCategoriesList: 'admin/fetchCategories'
    }),
    async fetchCourses() {
      this.loading = true
      
      try {
        const { page, itemsPerPage, sortBy, sortDesc } = this.options
        const sortField = sortBy.length > 0 ? sortBy[0] : 'createdAt'
        const sortOrder = sortDesc.length > 0 && sortDesc[0] ? 'desc' : 'asc'
        
        const params = {
          page,
          limit: itemsPerPage,
          sort: sortField,
          order: sortOrder,
          search: this.searchQuery,
          categoryId: this.selectedCategory,
          status: this.selectedStatus
        }
        
        const response = await this.fetchCoursesList(params)
        this.courses = response.courses
        this.totalCourses = response.total
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '获取课程列表失败',
          color: 'error'
        })
      } finally {
        this.loading = false
      }
    },
    async fetchCategories() {
      try {
        const response = await this.fetchCategoriesList()
        this.categories = response.categories
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '获取分类列表失败',
          color: 'error'
        })
      }
    },
    searchCourses() {
      this.options.page = 1
      this.fetchCourses()
    },
    getStatusColor(status) {
      const colors = {
        draft: 'grey',
        published: 'success',
        unpublished: 'error'
      }
      return colors[status] || 'grey'
    },
    getStatusText(status) {
      const texts = {
        draft: '草稿',
        published: '已发布',
        unpublished: '已下架'
      }
      return texts[status] || status
    },
    openAddCourseDialog() {
      this.isEditing = false
      this.currentCourse = {
        id: null,
        title: '',
        categoryId: null,
        price: 0,
        status: 'draft',
        description: '',
        objectives: '',
        thumbnail: '',
        video: ''
      }
      this.thumbnailFile = null
      this.videoFile = null
      this.courseDialog = true
    },
    editCourse(course) {
      this.isEditing = true
      this.currentCourse = { ...course }
      this.thumbnailFile = null
      this.videoFile = null
      this.courseDialog = true
    },
    closeCourseDialog() {
      this.courseDialog = false
      this.$refs.courseForm.resetValidation()
    },
    async saveCourse() {
      if (!this.$refs.courseForm.validate()) return
      
      try {
        const formData = new FormData()
        formData.append('title', this.currentCourse.title)
        formData.append('categoryId', this.currentCourse.categoryId)
        formData.append('price', this.currentCourse.price)
        formData.append('status', this.currentCourse.status)
        formData.append('description', this.currentCourse.description)
        formData.append('objectives', this.currentCourse.objectives)
        
        if (this.thumbnailFile) {
          formData.append('thumbnail', this.thumbnailFile)
        }
        
        if (this.videoFile) {
          formData.append('video', this.videoFile)
        }
        
        if (this.isEditing) {
          formData.append('id', this.currentCourse.id)
          await this.updateCourse(formData)
          this.$store.dispatch('app/showNotification', {
            message: '课程更新成功',
            color: 'success'
          })
        } else {
          await this.createCourse(formData)
          this.$store.dispatch('app/showNotification', {
            message: '课程创建成功',
            color: 'success'
          })
        }
        
        this.closeCourseDialog()
        this.fetchCourses()
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: this.isEditing ? '课程更新失败' : '课程创建失败',
          color: 'error'
        })
      }
    },
    deleteCourse(course) {
      this.selectedCourse = course
      this.deleteDialog = true
    },
    async confirmDelete() {
      try {
        await this.deleteCourseById(this.selectedCourse.id)
        this.$store.dispatch('app/showNotification', {
          message: '课程删除成功',
          color: 'success'
        })
        
        this.deleteDialog = false
        this.fetchCourses()
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '课程删除失败',
          color: 'error'
        })
      }
    }
  }
}
</script>
