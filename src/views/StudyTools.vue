<template>
  <div class="study-tools">
    <v-container>
      <v-breadcrumbs
        :items="breadcrumbs"
        large
        class="mb-4"
      ></v-breadcrumbs>
      
      <h1 class="text-h3 font-weight-bold mb-6">学习工具</h1>
      
      <v-row>
        <v-col cols="12" md="3">
          <v-card class="tools-nav">
            <v-list>
              <v-list-item-group v-model="selectedTool" color="primary">
                <v-list-item
                  v-for="(tool, index) in tools"
                  :key="index"
                  :value="tool.value"
                  @click="navigateToTool(tool.value)"
                >
                  <v-list-item-icon>
                    <v-icon>{{ tool.icon }}</v-icon>
                  </v-list-item-icon>
                  <v-list-item-content>
                    <v-list-item-title>{{ tool.title }}</v-list-item-title>
                  </v-list-item-content>
                </v-list-item>
              </v-list-item-group>
            </v-list>
          </v-card>
        </v-col>
        
        <v-col cols="12" md="9">
          <!-- 笔记工具 -->
          <v-card v-if="selectedTool === 'notes'">
            <v-card-title class="d-flex justify-space-between align-center">
              <span>学习笔记</span>
              <v-btn color="primary" @click="openNoteDialog">
                <v-icon left>mdi-plus</v-icon>
                新建笔记
              </v-btn>
            </v-card-title>
            
            <v-card-text>
              <v-text-field
                v-model="notesSearch"
                label="搜索笔记"
                prepend-inner-icon="mdi-magnify"
                clearable
                outlined
                dense
                class="mb-4"
              ></v-text-field>
              
              <v-row>
                <v-col
                  v-for="note in filteredNotes"
                  :key="note.id"
                  cols="12" md="6"
                >
                  <v-card
                    class="note-card"
                    @click="openNoteDetail(note)"
                    height="100%"
                  >
                    <v-card-title class="text-subtitle-1">
                      {{ note.title }}
                    </v-card-title>
                    
                    <v-card-subtitle>
                      {{ formatDate(note.updatedAt) }}
                    </v-card-subtitle>
                    
                    <v-card-text>
                      <p class="text-truncate-2">{{ note.content }}</p>
                      
                      <div class="d-flex justify-space-between align-center mt-2">
                        <v-chip
                          v-if="note.course"
                          color="primary"
                          small
                        >
                          {{ note.course.title }}
                        </v-chip>
                        
                        <div>
                          <v-btn icon small @click.stop="editNote(note)">
                            <v-icon small>mdi-pencil</v-icon>
                          </v-btn>
                          <v-btn icon small @click.stop="deleteNote(note)">
                            <v-icon small>mdi-delete</v-icon>
                          </v-btn>
                        </div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>
              
              <div v-if="filteredNotes.length === 0" class="text-center py-8">
                <v-icon size="64" color="grey lighten-2">mdi-note-text-outline</v-icon>
                <div class="text-h6 text--secondary mt-2">暂无笔记</div>
                <v-btn color="primary" class="mt-4" @click="openNoteDialog">
                  创建第一条笔记
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
          
          <!-- 闪卡工具 -->
          <v-card v-else-if="selectedTool === 'flashcards'">
            <v-card-title class="d-flex justify-space-between align-center">
              <span>学习闪卡</span>
              <v-btn color="primary" @click="openFlashcardDialog">
                <v-icon left>mdi-plus</v-icon>
                新建闪卡
              </v-btn>
            </v-card-title>
            
            <v-card-text>
              <v-text-field
                v-model="flashcardsSearch"
                label="搜索闪卡"
                prepend-inner-icon="mdi-magnify"
                clearable
                outlined
                dense
                class="mb-4"
              ></v-text-field>
              
              <v-row>
                <v-col
                  v-for="flashcard in filteredFlashcards"
                  :key="flashcard.id"
                  cols="12" md="6"
                >
                  <v-card
                    class="flashcard-card"
                    @click="openFlashcardDetail(flashcard)"
                    height="100%"
                  >
                    <v-card-title class="text-subtitle-1">
                      {{ flashcard.front }}
                    </v-card-title>
                    
                    <v-card-text>
                      <div class="d-flex justify-space-between align-center">
                        <v-chip
                          v-if="flashcard.category"
                          color="primary"
                          small
                        >
                          {{ flashcard.category.name }}
                        </v-chip>
                        
                        <div>
                          <v-btn icon small @click.stop="editFlashcard(flashcard)">
                            <v-icon small>mdi-pencil</v-icon>
                          </v-btn>
                          <v-btn icon small @click.stop="deleteFlashcard(flashcard)">
                            <v-icon small>mdi-delete</v-icon>
                          </v-btn>
                        </div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>
              
              <div v-if="filteredFlashcards.length === 0" class="text-center py-8">
                <v-icon size="64" color="grey lighten-2">mdi-cards-outline</v-icon>
                <div class="text-h6 text--secondary mt-2">暂无闪卡</div>
                <v-btn color="primary" class="mt-4" @click="openFlashcardDialog">
                  创建第一张闪卡
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
          
          <!-- 思维导图工具 -->
          <v-card v-else-if="selectedTool === 'mindmap'">
            <v-card-title class="d-flex justify-space-between align-center">
              <span>思维导图</span>
              <v-btn color="primary" @click="openMindmapDialog">
                <v-icon left>mdi-plus</v-icon>
                新建导图
              </v-btn>
            </v-card-title>
            
            <v-card-text>
              <v-text-field
                v-model="mindmapsSearch"
                label="搜索导图"
                prepend-inner-icon="mdi-magnify"
                clearable
                outlined
                dense
                class="mb-4"
              ></v-text-field>
              
              <v-row>
                <v-col
                  v-for="mindmap in filteredMindmaps"
                  :key="mindmap.id"
                  cols="12" md="6"
                >
                  <v-card
                    class="mindmap-card"
                    @click="openMindmapDetail(mindmap)"
                    height="100%"
                  >
                    <v-img
                      :src="mindmap.thumbnail || 'https://picsum.photos/seed/mindmap/400/200.jpg'"
                      :alt="mindmap.title"
                      height="150"
                    ></v-img>
                    
                    <v-card-title class="text-subtitle-1">
                      {{ mindmap.title }}
                    </v-card-title>
                    
                    <v-card-text>
                      <div class="d-flex justify-space-between align-center">
                        <span class="text-caption">{{ formatDate(mindmap.updatedAt) }}</span>
                        
                        <div>
                          <v-btn icon small @click.stop="editMindmap(mindmap)">
                            <v-icon small>mdi-pencil</v-icon>
                          </v-btn>
                          <v-btn icon small @click.stop="deleteMindmap(mindmap)">
                            <v-icon small>mdi-delete</v-icon>
                          </v-btn>
                        </div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>
              
              <div v-if="filteredMindmaps.length === 0" class="text-center py-8">
                <v-icon size="64" color="grey lighten-2">mdi-graph</v-icon>
                <div class="text-h6 text--secondary mt-2">暂无思维导图</div>
                <v-btn color="primary" class="mt-4" @click="openMindmapDialog">
                  创建第一张思维导图
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
          
          <!-- 学习计划工具 -->
          <v-card v-else-if="selectedTool === 'plan'">
            <v-card-title class="d-flex justify-space-between align-center">
              <span>学习计划</span>
              <v-btn color="primary" @click="openPlanDialog">
                <v-icon left>mdi-plus</v-icon>
                新建计划
              </v-btn>
            </v-card-title>
            
            <v-card-text>
              <v-text-field
                v-model="plansSearch"
                label="搜索计划"
                prepend-inner-icon="mdi-magnify"
                clearable
                outlined
                dense
                class="mb-4"
              ></v-text-field>
              
              <v-timeline>
                <v-timeline-item
                  v-for="plan in filteredPlans"
                  :key="plan.id"
                  :color="getPlanStatusColor(plan.status)"
                  small
                >
                  <v-card>
                    <v-card-title class="text-subtitle-1">
                      {{ plan.title }}
                    </v-card-title>
                    
                    <v-card-text>
                      <p>{{ plan.description }}</p>
                      
                      <div class="d-flex justify-space-between align-center">
                        <div>
                          <v-chip
                            :color="getPlanStatusColor(plan.status)"
                            small
                          >
                            {{ getPlanStatusText(plan.status) }}
                          </v-chip>
                          <span class="text-caption ml-2">
                            {{ formatDate(plan.startDate) }} - {{ formatDate(plan.endDate) }}
                          </span>
                        </div>
                        
                        <div>
                          <v-btn icon small @click.stop="editPlan(plan)">
                            <v-icon small>mdi-pencil</v-icon>
                          </v-btn>
                          <v-btn icon small @click.stop="deletePlan(plan)">
                            <v-icon small>mdi-delete</v-icon>
                          </v-btn>
                        </div>
                      </div>
                      
                      <v-progress-linear
                        :value="plan.progress"
                        height="8"
                        color="primary"
                        class="mt-3"
                      ></v-progress-linear>
                      
                      <div class="d-flex justify-space-between align-center mt-1">
                        <span class="text-caption">进度</span>
                        <span class="text-caption">{{ plan.progress }}%</span>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-timeline-item>
              </v-timeline>
              
              <div v-if="filteredPlans.length === 0" class="text-center py-8">
                <v-icon size="64" color="grey lighten-2">mdi-calendar-check</v-icon>
                <div class="text-h6 text--secondary mt-2">暂无学习计划</div>
                <v-btn color="primary" class="mt-4" @click="openPlanDialog">
                  创建第一个学习计划
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    
    <!-- 笔记对话框 -->
    <v-dialog v-model="noteDialog" max-width="800px">
      <v-card>
        <v-card-title class="text-h5">
          {{ isEditingNote ? '编辑笔记' : '新建笔记' }}
        </v-card-title>
        
        <v-card-text>
          <v-form ref="noteForm" v-model="validNoteForm" lazy-validation>
            <v-text-field
              v-model="currentNote.title"
              :rules="[rules.required]"
              label="笔记标题"
              required
              outlined
              dense
            ></v-text-field>
            
            <v-select
              v-model="currentNote.courseId"
              :items="courses"
              item-text="title"
              item-value="id"
              label="关联课程"
              clearable
              outlined
              dense
            ></v-select>
            
            <v-textarea
              v-model="currentNote.content"
              :rules="[rules.required]"
              label="笔记内容"
              required
              outlined
              rows="10"
            ></v-textarea>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="noteDialog = false">
            取消
          </v-btn>
          <v-btn color="blue darken-1" text @click="saveNote" :disabled="!validNoteForm">
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    
    <!-- 闪卡对话框 -->
    <v-dialog v-model="flashcardDialog" max-width="600px">
      <v-card>
        <v-card-title class="text-h5">
          {{ isEditingFlashcard ? '编辑闪卡' : '新建闪卡' }}
        </v-card-title>
        
        <v-card-text>
          <v-form ref="flashcardForm" v-model="validFlashcardForm" lazy-validation>
            <v-text-field
              v-model="currentFlashcard.front"
              :rules="[rules.required]"
              label="正面内容"
              required
              outlined
              dense
            ></v-text-field>
            
            <v-text-field
              v-model="currentFlashcard.back"
              :rules="[rules.required]"
              label="背面内容"
              required
              outlined
              dense
            ></v-text-field>
            
            <v-select
              v-model="currentFlashcard.categoryId"
              :items="flashcardCategories"
              item-text="name"
              item-value="id"
              label="分类"
              clearable
              outlined
              dense
            ></v-select>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="flashcardDialog = false">
            取消
          </v-btn>
          <v-btn color="blue darken-1" text @click="saveFlashcard" :disabled="!validFlashcardForm">
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    
    <!-- 思维导图对话框 -->
    <v-dialog v-model="mindmapDialog" max-width="600px">
      <v-card>
        <v-card-title class="text-h5">
          {{ isEditingMindmap ? '编辑导图' : '新建导图' }}
        </v-card-title>
        
        <v-card-text>
          <v-form ref="mindmapForm" v-model="validMindmapForm" lazy-validation>
            <v-text-field
              v-model="currentMindmap.title"
              :rules="[rules.required]"
              label="导图标题"
              required
              outlined
              dense
            ></v-text-field>
            
            <v-textarea
              v-model="currentMindmap.description"
              label="导图描述"
              outlined
              rows="3"
            ></v-textarea>
            
            <v-file-input
              v-model="mindmapFile"
              label="导图文件"
              prepend-icon="mdi-file-upload"
              accept=".png,.jpg,.jpeg,.gif"
              outlined
              dense
              show-size
            ></v-file-input>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="mindmapDialog = false">
            取消
          </v-btn>
          <v-btn color="blue darken-1" text @click="saveMindmap" :disabled="!validMindmapForm">
            保存
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    
    <!-- 学习计划对话框 -->
    <v-dialog v-model="planDialog" max-width="600px">
      <v-card>
        <v-card-title class="text-h5">
          {{ isEditingPlan ? '编辑计划' : '新建计划' }}
        </v-card-title>
        
        <v-card-text>
          <v-form ref="planForm" v-model="validPlanForm" lazy-validation>
            <v-text-field
              v-model="currentPlan.title"
              :rules="[rules.required]"
              label="计划标题"
              required
              outlined
              dense
            ></v-text-field>
            
            <v-textarea
              v-model="currentPlan.description"
              :rules="[rules.required]"
              label="计划描述"
              required
              outlined
              rows="3"
            ></v-textarea>
            
            <v-row>
              <v-col cols="12" md="6">
                <v-menu
                  v-model="startDateMenu"
                  :close-on-content-click="false"
                  :nudge-right="40"
                  transition="scale-transition"
                  offset-y
                  min-width="auto"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field
                      v-model="currentPlan.startDate"
                      label="开始日期"
                      prepend-icon="mdi-calendar"
                      readonly
                      v-bind="attrs"
                      v-on="on"
                      outlined
                      dense
                    ></v-text-field>
                  </template>
                  <v-date-picker
                    v-model="currentPlan.startDate"
                    @input="startDateMenu = false"
                  ></v-date-picker>
                </v-menu>
              </v-col>
              
              <v-col cols="12" md="6">
                <v-menu
                  v-model="endDateMenu"
                  :close-on-content-click="false"
                  :nudge-right="40"
                  transition="scale-transition"
                  offset-y
                  min-width="auto"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field
                      v-model="currentPlan.endDate"
                      label="结束日期"
                      prepend-icon="mdi-calendar"
                      readonly
                      v-bind="attrs"
                      v-on="on"
                      outlined
                      dense
                    ></v-text-field>
                  </template>
                  <v-date-picker
                    v-model="currentPlan.endDate"
                    @input="endDateMenu = false"
                  ></v-date-picker>
                </v-menu>
              </v-col>
            </v-row>
            
            <v-select
              v-model="currentPlan.courseIds"
              :items="courses"
              item-text="title"
              item-value="id"
              label="关联课程"
              multiple
              clearable
              outlined
              dense
            ></v-select>
          </v-form>
        </v-card-text>
        
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="planDialog = false">
            取消
          </v-btn>
          <v-btn color="blue darken-1" text @click="savePlan" :disabled="!validPlanForm">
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
          您确定要删除{{ getDeleteItemName() }}吗？此操作不可撤销。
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
import { mapActions, mapGetters } from 'vuex'

export default {
  name: 'StudyTools',
  data() {
    return {
      breadcrumbs: [
        {
          text: '首页',
          disabled: false,
          href: '/',
        },
        {
          text: '学习工具',
          disabled: true,
          href: '/study-tools',
        }
      ],
      selectedTool: 'notes',
      tools: [
        { title: '学习笔记', value: 'notes', icon: 'mdi-note-text' },
        { title: '学习闪卡', value: 'flashcards', icon: 'mdi-cards' },
        { title: '思维导图', value: 'mindmap', icon: 'mdi-graph' },
        { title: '学习计划', value: 'plan', icon: 'mdi-calendar-check' }
      ],
      
      // 笔记相关
      notes: [],
      notesSearch: '',
      noteDialog: false,
      validNoteForm: true,
      isEditingNote: false,
      currentNote: {
        id: null,
        title: '',
        content: '',
        courseId: null
      },
      
      // 闪卡相关
      flashcards: [],
      flashcardsSearch: '',
      flashcardDialog: false,
      validFlashcardForm: true,
      isEditingFlashcard: false,
      currentFlashcard: {
        id: null,
        front: '',
        back: '',
        categoryId: null
      },
      flashcardCategories: [],
      
      // 思维导图相关
      mindmaps: [],
      mindmapsSearch: '',
      mindmapDialog: false,
      validMindmapForm: true,
      isEditingMindmap: false,
      currentMindmap: {
        id: null,
        title: '',
        description: '',
        thumbnail: ''
      },
      mindmapFile: null,
      
      // 学习计划相关
      plans: [],
      plansSearch: '',
      planDialog: false,
      validPlanForm: true,
      isEditingPlan: false,
      currentPlan: {
        id: null,
        title: '',
        description: '',
        startDate: null,
        endDate: null,
        courseIds: [],
        status: 'planned',
        progress: 0
      },
      startDateMenu: false,
      endDateMenu: false,
      
      // 删除确认相关
      deleteDialog: false,
      deleteItemType: '',
      deleteItem: {},
      
      // 表单验证规则
      rules: {
        required: value => !!value || '必填项'
      },
      
      // 课程列表
      courses: []
    }
  },
  computed: {
    filteredNotes() {
      if (!this.notesSearch) return this.notes
      const search = this.notesSearch.toLowerCase()
      return this.notes.filter(note => 
        note.title.toLowerCase().includes(search) || 
        note.content.toLowerCase().includes(search)
      )
    },
    filteredFlashcards() {
      if (!this.flashcardsSearch) return this.flashcards
      const search = this.flashcardsSearch.toLowerCase()
      return this.flashcards.filter(flashcard => 
        flashcard.front.toLowerCase().includes(search) || 
        flashcard.back.toLowerCase().includes(search)
      )
    },
    filteredMindmaps() {
      if (!this.mindmapsSearch) return this.mindmaps
      const search = this.mindmapsSearch.toLowerCase()
      return this.mindmaps.filter(mindmap => 
        mindmap.title.toLowerCase().includes(search) || 
        mindmap.description.toLowerCase().includes(search)
      )
    },
    filteredPlans() {
      if (!this.plansSearch) return this.plans
      const search = this.plansSearch.toLowerCase()
      return this.plans.filter(plan => 
        plan.title.toLowerCase().includes(search) || 
        plan.description.toLowerCase().includes(search)
      )
    }
  },
  watch: {
    $route(to) {
      if (to.query.tool) {
        this.selectedTool = to.query.tool
      }
    }
  },
  mounted() {
    // 从URL参数获取选中的工具
    if (this.$route.query.tool) {
      this.selectedTool = this.$route.query.tool
    }
    
    // 初始化数据
    this.fetchInitialData()
  },
  methods: {
    ...mapActions({
      fetchNotes: 'notes/fetchNotes',
      createNote: 'notes/createNote',
      updateNote: 'notes/updateNote',
      deleteNoteById: 'notes/deleteNote',
      fetchFlashcards: 'flashcards/fetchFlashcards',
      createFlashcard: 'flashcards/createFlashcard',
      updateFlashcard: 'flashcards/updateFlashcard',
      deleteFlashcardById: 'flashcards/deleteFlashcard',
      fetchFlashcardCategories: 'flashcards/fetchCategories',
      fetchMindmaps: 'mindmaps/fetchMindmaps',
      createMindmap: 'mindmaps/createMindmap',
      updateMindmap: 'mindmaps/updateMindmap',
      deleteMindmapById: 'mindmaps/deleteMindmap',
      fetchPlans: 'plans/fetchPlans',
      createPlan: 'plans/createPlan',
      updatePlan: 'plans/updatePlan',
      deletePlanById: 'plans/deletePlan',
      fetchUserCourses: 'courses/fetchUserCourses'
    }),
    async fetchInitialData() {
      try {
        // 获取用户课程列表
        this.courses = await this.fetchUserCourses()
        
        // 根据选中的工具获取相应数据
        await this.fetchToolData()
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '获取数据失败',
          color: 'error'
        })
      }
    },
    async fetchToolData() {
      switch (this.selectedTool) {
        case 'notes':
          this.notes = await this.fetchNotes()
          break
        case 'flashcards':
          this.flashcards = await this.fetchFlashcards()
          this.flashcardCategories = await this.fetchFlashcardCategories()
          break
        case 'mindmap':
          this.mindmaps = await this.fetchMindmaps()
          break
        case 'plan':
          this.plans = await this.fetchPlans()
          break
      }
    },
    navigateToTool(tool) {
      this.$router.push({
        path: '/study-tools',
        query: { tool }
      })
    },
    
    // 笔记相关方法
    openNoteDialog() {
      this.isEditingNote = false
      this.currentNote = {
        id: null,
        title: '',
        content: '',
        courseId: null
      }
      this.noteDialog = true
    },
    editNote(note) {
      this.isEditingNote = true
      this.currentNote = { ...note }
      this.noteDialog = true
    },
    async saveNote() {
      if (!this.$refs.noteForm.validate()) return
      
      try {
        if (this.isEditingNote) {
          await this.updateNote(this.currentNote)
          this.$store.dispatch('app/showNotification', {
            message: '笔记更新成功',
            color: 'success'
          })
        } else {
          await this.createNote(this.currentNote)
          this.$store.dispatch('app/showNotification', {
            message: '笔记创建成功',
            color: 'success'
          })
        }
        
        this.noteDialog = false
        this.notes = await this.fetchNotes()
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: this.isEditingNote ? '笔记更新失败' : '笔记创建失败',
          color: 'error'
        })
      }
    },
    deleteNote(note) {
      this.deleteItemType = 'note'
      this.deleteItem = note
      this.deleteDialog = true
    },
    openNoteDetail(note) {
      this.$router.push(`/study-tools/notes/${note.id}`)
    },
    
    // 闪卡相关方法
    openFlashcardDialog() {
      this.isEditingFlashcard = false
      this.currentFlashcard = {
        id: null,
        front: '',
        back: '',
        categoryId: null
      }
      this.flashcardDialog = true
    },
    editFlashcard(flashcard) {
      this.isEditingFlashcard = true
      this.currentFlashcard = { ...flashcard }
      this.flashcardDialog = true
    },
    async saveFlashcard() {
      if (!this.$refs.flashcardForm.validate()) return
      
      try {
        if (this.isEditingFlashcard) {
          await this.updateFlashcard(this.currentFlashcard)
          this.$store.dispatch('app/showNotification', {
            message: '闪卡更新成功',
            color: 'success'
          })
        } else {
          await this.createFlashcard(this.currentFlashcard)
          this.$store.dispatch('app/showNotification', {
            message: '闪卡创建成功',
            color: 'success'
          })
        }
        
        this.flashcardDialog = false
        this.flashcards = await this.fetchFlashcards()
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: this.isEditingFlashcard ? '闪卡更新失败' : '闪卡创建失败',
          color: 'error'
        })
      }
    },
    deleteFlashcard(flashcard) {
      this.deleteItemType = 'flashcard'
      this.deleteItem = flashcard
      this.deleteDialog = true
    },
    openFlashcardDetail(flashcard) {
      this.$router.push(`/study-tools/flashcards/${flashcard.id}`)
    },
    
    // 思维导图相关方法
    openMindmapDialog() {
      this.isEditingMindmap = false
      this.currentMindmap = {
        id: null,
        title: '',
        description: '',
        thumbnail: ''
      }
      this.mindmapFile = null
      this.mindmapDialog = true
    },
    editMindmap(mindmap) {
      this.isEditingMindmap = true
      this.currentMindmap = { ...mindmap }
      this.mindmapFile = null
      this.mindmapDialog = true
    },
    async saveMindmap() {
      if (!this.$refs.mindmapForm.validate()) return
      
      try {
        const formData = new FormData()
        formData.append('title', this.currentMindmap.title)
        formData.append('description', this.currentMindmap.description)
        
        if (this.mindmapFile) {
          formData.append('image', this.mindmapFile)
        }
        
        if (this.isEditingMindmap) {
          formData.append('id', this.currentMindmap.id)
          await this.updateMindmap(formData)
          this.$store.dispatch('app/showNotification', {
            message: '导图更新成功',
            color: 'success'
          })
        } else {
          await this.createMindmap(formData)
          this.$store.dispatch('app/showNotification', {
            message: '导图创建成功',
            color: 'success'
          })
        }
        
        this.mindmapDialog = false
        this.mindmaps = await this.fetchMindmaps()
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: this.isEditingMindmap ? '导图更新失败' : '导图创建失败',
          color: 'error'
        })
      }
    },
    deleteMindmap(mindmap) {
      this.deleteItemType = 'mindmap'
      this.deleteItem = mindmap
      this.deleteDialog = true
    },
    openMindmapDetail(mindmap) {
      this.$router.push(`/study-tools/mindmaps/${mindmap.id}`)
    },
    
    // 学习计划相关方法
    openPlanDialog() {
      this.isEditingPlan = false
      this.currentPlan = {
        id: null,
        title: '',
        description: '',
        startDate: null,
        endDate: null,
        courseIds: [],
        status: 'planned',
        progress: 0
      }
      this.planDialog = true
    },
    editPlan(plan) {
      this.isEditingPlan = true
      this.currentPlan = { ...plan }
      this.planDialog = true
    },
    async savePlan() {
      if (!this.$refs.planForm.validate()) return
      
      try {
        if (this.isEditingPlan) {
          await this.updatePlan(this.currentPlan)
          this.$store.dispatch('app/showNotification', {
            message: '计划更新成功',
            color: 'success'
          })
        } else {
          await this.createPlan(this.currentPlan)
          this.$store.dispatch('app/showNotification', {
            message: '计划创建成功',
            color: 'success'
          })
        }
        
        this.planDialog = false
        this.plans = await this.fetchPlans()
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: this.isEditingPlan ? '计划更新失败' : '计划创建失败',
          color: 'error'
        })
      }
    },
    deletePlan(plan) {
      this.deleteItemType = 'plan'
      this.deleteItem = plan
      this.deleteDialog = true
    },
    getPlanStatusColor(status) {
      const colors = {
        planned: 'info',
        in_progress: 'primary',
        completed: 'success',
        cancelled: 'error'
      }
      return colors[status] || 'grey'
    },
    getPlanStatusText(status) {
      const texts = {
        planned: '计划中',
        in_progress: '进行中',
        completed: '已完成',
        cancelled: '已取消'
      }
      return texts[status] || status
    },
    
    // 删除确认相关方法
    getDeleteItemName() {
      const names = {
        note: '笔记',
        flashcard: '闪卡',
        mindmap: '思维导图',
        plan: '学习计划'
      }
      return names[this.deleteItemType] || '项目'
    },
    async confirmDelete() {
      try {
        switch (this.deleteItemType) {
          case 'note':
            await this.deleteNoteById(this.deleteItem.id)
            this.notes = await this.fetchNotes()
            break
          case 'flashcard':
            await this.deleteFlashcardById(this.deleteItem.id)
            this.flashcards = await this.fetchFlashcards()
            break
          case 'mindmap':
            await this.deleteMindmapById(this.deleteItem.id)
            this.mindmaps = await this.fetchMindmaps()
            break
          case 'plan':
            await this.deletePlanById(this.deleteItem.id)
            this.plans = await this.fetchPlans()
            break
        }
        
        this.$store.dispatch('app/showNotification', {
          message: '删除成功',
          color: 'success'
        })
        
        this.deleteDialog = false
      } catch (error) {
        this.$store.dispatch('app/showNotification', {
          message: '删除失败',
          color: 'error'
        })
      }
    },
    
    // 通用方法
    formatDate(date) {
      if (!date) return ''
      
      const d = new Date(date)
      return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    }
  }
}
</script>

<style lang="scss" scoped>
@import "@/assets/css/variables.scss";

.study-tools {
  .tools-nav {
    position: sticky;
    top: 20px;
  }
  
  .note-card,
  .flashcard-card,
  .mindmap-card {
    cursor: pointer;
    transition: transform 0.3s, box-shadow 0.3s;
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
  }
  
  .text-truncate-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
</style>
