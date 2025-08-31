<template>
    <div class="course-management">
      <div class="card mb-4">
        <div class="card-header">
          <div class="row align-items-center">
            <div class="col-md-6">
              <h5 class="mb-0">课程管理</h5>
            </div>
            <div class="col-md-6 text-end">
              <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addCourseModal">
                <i class="bi bi-plus-circle"></i> 添加课程
              </button>
            </div>
          </div>
        </div>
        <div class="card-body">
          <div class="row mb-3">
            <div class="col-md-6">
              <div class="input-group">
                <input type="text" class="form-control" placeholder="搜索课程..." v-model="searchQuery">
                <button class="btn btn-outline-secondary" type="button">
                  <i class="bi bi-search"></i>
                </button>
              </div>
            </div>
            <div class="col-md-6 text-end">
              <div class="btn-group" role="group">
                <button type="button" class="btn btn-outline-secondary" :class="{ active: activeFilter === 'all' }" @click="activeFilter = 'all'">全部</button>
                <button type="button" class="btn btn-outline-secondary" :class="{ active: activeFilter === 'public' }" @click="activeFilter = 'public'">公共课</button>
                <button type="button" class="btn btn-outline-secondary" :class="{ active: activeFilter === 'major' }" @click="activeFilter = 'major'">专业课</button>
                <button type="button" class="btn btn-outline-secondary" :class="{ active: activeFilter === 'elective' }" @click="activeFilter = 'elective'">选修课</button>
              </div>
            </div>
          </div>
          
          <div class="table-responsive">
            <table class="table table-bordered" width="100%" cellspacing="0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>课程名称</th>
                  <th>类型</th>
                  <th>难度</th>
                  <th>创建时间</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="course in filteredCourses" :key="course.id">
                  <td>{{ course.id }}</td>
                  <td>{{ course.title }}</td>
                  <td>
                    <span class="badge bg-primary" v-if="course.type === 'public'">公共课</span>
                    <span class="badge bg-success" v-else-if="course.type === 'major'">专业课</span>
                    <span class="badge bg-info" v-else>选修课</span>
                  </td>
                  <td>
                    <span class="badge bg-warning" v-if="course.level === 'beginner'">初级</span>
                    <span class="badge bg-info" v-else-if="course.level === 'intermediate'">中级</span>
                    <span class="badge bg-danger" v-else>高级</span>
                  </td>
                  <td>{{ course.createDate }}</td>
                  <td>
                    <span class="badge bg-success" v-if="course.status === 'published'">已发布</span>
                    <span class="badge bg-warning" v-else-if="course.status === 'draft'">草稿</span>
                    <span class="badge bg-secondary" v-else>已下架</span>
                  </td>
                  <td>
                    <div class="btn-group" role="group">
                      <button class="btn btn-sm btn-outline-primary" @click="editCourse(course)">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-info" @click="manageContent(course)">
                        <i class="bi bi-folder"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-danger" @click="confirmDelete(course)">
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
      
      <!-- 添加课程模态框 -->
      <div class="modal fade" id="addCourseModal" tabindex="-1" aria-labelledby="addCourseModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="addCourseModalLabel">添加新课程</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="addCourse">
                <div class="row">
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="title" class="form-label">课程名称</label>
                      <input type="text" class="form-control" id="title" v-model="newCourse.title" required>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="type" class="form-label">课程类型</label>
                      <select class="form-select" id="type" v-model="newCourse.type" required>
                        <option value="public">公共课</option>
                        <option value="major">专业课</option>
                        <option value="elective">选修课</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <div class="row">
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="level" class="form-label">难度级别</label>
                      <select class="form-select" id="level" v-model="newCourse.level" required>
                        <option value="beginner">初级</option>
                        <option value="intermediate">中级</option>
                        <option value="advanced">高级</option>
                      </select>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="status" class="form-label">状态</label>
                      <select class="form-select" id="status" v-model="newCourse.status">
                        <option value="draft">草稿</option>
                        <option value="published">已发布</option>
                        <option value="archived">已下架</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <div class="mb-3">
                  <label for="description" class="form-label">课程描述</label>
                  <textarea class="form-control" id="description" rows="3" v-model="newCourse.description" required></textarea>
                </div>
                
                <div class="mb-3">
                  <label for="image" class="form-label">课程封面</label>
                  <input type="file" class="form-control" id="image" @change="handleImageUpload" accept="image/*">
                  <div class="mt-2" v-if="newCourse.imagePreview">
                    <img :src="newCourse.imagePreview" class="img-thumbnail" alt="课程封面预览" style="max-height: 200px;">
                  </div>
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
      
      <!-- 编辑课程模态框 -->
      <div class="modal fade" id="editCourseModal" tabindex="-1" aria-labelledby="editCourseModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="editCourseModalLabel">编辑课程</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <form @submit.prevent="updateCourse">
                <div class="row">
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="edit-title" class="form-label">课程名称</label>
                      <input type="text" class="form-control" id="edit-title" v-model="editingCourse.title" required>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="edit-type" class="form-label">课程类型</label>
                      <select class="form-select" id="edit-type" v-model="editingCourse.type" required>
                        <option value="public">公共课</option>
                        <option value="major">专业课</option>
                        <option value="elective">选修课</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <div class="row">
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="edit-level" class="form-label">难度级别</label>
                      <select class="form-select" id="edit-level" v-model="editingCourse.level" required>
                        <option value="beginner">初级</option>
                        <option value="intermediate">中级</option>
                        <option value="advanced">高级</option>
                      </select>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label for="edit-status" class="form-label">状态</label>
                      <select class="form-select" id="edit-status" v-model="editingCourse.status">
                        <option value="draft">草稿</option>
                        <option value="published">已发布</option>
                        <option value="archived">已下架</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <div class="mb-3">
                  <label for="edit-description" class="form-label">课程描述</label>
                  <textarea class="form-control" id="edit-description" rows="3" v-model="editingCourse.description" required></textarea>
                </div>
                
                <div class="mb-3">
                  <label for="edit-image" class="form-label">课程封面</label>
                  <input type="file" class="form-control" id="edit-image" @change="handleEditImageUpload" accept="image/*">
                  <div class="mt-2" v-if="editingCourse.imagePreview">
                    <img :src="editingCourse.imagePreview" class="img-thumbnail" alt="课程封面预览" style="max-height: 200px;">
                  </div>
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
      <div class="modal fade" id="deleteCourseModal" tabindex="-1" aria-labelledby="deleteCourseModalLabel" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="deleteCourseModalLabel">确认删除</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <p>确定要删除课程 <strong>{{ deletingCourse.title }}</strong> 吗？此操作不可撤销。</p>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
              <button type="button" class="btn btn-danger" @click="deleteCourse">确认删除</button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 内容管理模态框 -->
      <div class="modal fade" id="contentManagementModal" tabindex="-1" aria-labelledby="contentManagementModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="contentManagementModalLabel">内容管理 - {{ currentCourse.title }}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="row mb-3">
                <div class="col">
                  <ul class="nav nav-tabs" id="contentTab" role="tablist">
                    <li class="nav-item" role="presentation">
                      <button class="nav-link active" id="chapters-tab" data-bs-toggle="tab" data-bs-target="#chapters" type="button" role="tab" aria-controls="chapters" aria-selected="true">章节管理</button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button class="nav-link" id="content-tab" data-bs-toggle="tab" data-bs-target="#content" type="button" role="tab" aria-controls="content" aria-selected="false">内容管理</button>
                    </li>
                    <li class="nav-item" role="presentation">
                      <button class="nav-link" id="quiz-tab" data-bs-toggle="tab" data-bs-target="#quiz" type="button" role="tab" aria-controls="quiz" aria-selected="false">测验管理</button>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div class="tab-content" id="contentTabContent">
                <div class="tab-pane fade show active" id="chapters" role="tabpanel" aria-labelledby="chapters-tab">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <h6>章节列表</h6>
                    <button class="btn btn-sm btn-primary" @click="addChapter">
                      <i class="bi bi-plus-circle"></i> 添加章节
                    </button>
                  </div>
                  
                  <div class="list-group">
                    <div class="list-group-item" v-for="(chapter, index) in chapters" :key="chapter.id">
                      <div class="d-flex justify-content-between align-items-center">
                        <div>
                          <h6>{{ chapter.title }}</h6>
                          <p class="mb-0 text-muted">{{ chapter.description }}</p>
                        </div>
                        <div>
                          <button class="btn btn-sm btn-outline-primary me-1" @click="editChapter(chapter)">
                            <i class="bi bi-pencil"></i>
                          </button>
                          <button class="btn btn-sm btn-outline-danger" @click="deleteChapter(chapter.id)">
                            <i class="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="tab-pane fade" id="content" role="tabpanel" aria-labelledby="content-tab">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <h6>内容列表</h6>
                    <button class="btn btn-sm btn-primary" @click="addContent">
                      <i class="bi bi-plus-circle"></i> 添加内容
                    </button>
                  </div>
                  
                  <div class="list-group">
                    <div class="list-group-item" v-for="content in contents" :key="content.id">
                      <div class="d-flex justify-content-between align-items-center">
                        <div>
                          <h6>{{ content.title }}</h6>
                          <p class="mb-0 text-muted">{{ content.description }}</p>
                          <small>
                            <span class="badge bg-primary me-1">{{ content.type }}</span>
                            <span class="badge bg-secondary">章节: {{ getChapterName(content.chapterId) }}</span>
                          </small>
                        </div>
                        <div>
                          <button class="btn btn-sm btn-outline-primary me-1" @click="editContent(content)">
                            <i class="bi bi-pencil"></i>
                          </button>
                          <button class="btn btn-sm btn-outline-danger" @click="deleteContent(content.id)">
                            <i class="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="tab-pane fade" id="quiz" role="tabpanel" aria-labelledby="quiz-tab">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <h6>测验列表
                    </h6>
                  <button class="btn btn-sm btn-primary" @click="addQuiz">
                    <i class="bi bi-plus-circle"></i> 添加测验
                  </button>
                </div>
                
                <div class="list-group">
                  <div class="list-group-item" v-for="quiz in quizzes" :key="quiz.id">
                    <div class="d-flex justify-content-between align-items-center">
                      <div>
                        <h6>{{ quiz.title }}</h6>
                        <p class="mb-0 text-muted">{{ quiz.description }}</p>
                        <small>
                          <span class="badge bg-primary me-1">{{ quiz.type }}</span>
                          <span class="badge bg-secondary">题目数: {{ quiz.questionCount }}</span>
                          <span class="badge bg-info">总分: {{ quiz.totalScore }}</span>
                        </small>
                      </div>
                      <div>
                        <button class="btn btn-sm btn-outline-primary me-1" @click="editQuiz(quiz)">
                          <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" @click="deleteQuiz(quiz.id)">
                          <i class="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">关闭</button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 添加章节模态框 -->
    <div class="modal fade" id="addChapterModal" tabindex="-1" aria-labelledby="addChapterModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="addChapterModalLabel">添加章节</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveChapter">
              <div class="mb-3">
                <label for="chapter-title" class="form-label">章节标题</label>
                <input type="text" class="form-control" id="chapter-title" v-model="newChapter.title" required>
              </div>
              <div class="mb-3">
                <label for="chapter-description" class="form-label">章节描述</label>
                <textarea class="form-control" id="chapter-description" rows="3" v-model="newChapter.description" required></textarea>
              </div>
              <div class="mb-3">
                <label for="chapter-order" class="form-label">排序</label>
                <input type="number" class="form-control" id="chapter-order" v-model="newChapter.order" min="1" required>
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
    
    <!-- 添加内容模态框 -->
    <div class="modal fade" id="addContentModal" tabindex="-1" aria-labelledby="addContentModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="addContentModalLabel">添加内容</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveContent">
              <div class="row">
                <div class="col-md-6">
                  <div class="mb-3">
                    <label for="content-title" class="form-label">内容标题</label>
                    <input type="text" class="form-control" id="content-title" v-model="newContent.title" required>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <label for="content-type" class="form-label">内容类型</label>
                    <select class="form-select" id="content-type" v-model="newContent.type" required>
                      <option value="video">视频</option>
                      <option value="audio">音频</option>
                      <option value="document">文档</option>
                      <option value="image">图片</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div class="mb-3">
                <label for="content-chapter" class="form-label">所属章节</label>
                <select class="form-select" id="content-chapter" v-model="newContent.chapterId" required>
                  <option value="" disabled>请选择章节</option>
                  <option v-for="chapter in chapters" :key="chapter.id" :value="chapter.id">{{ chapter.title }}</option>
                </select>
              </div>
              
              <div class="mb-3">
                <label for="content-description" class="form-label">内容描述</label>
                <textarea class="form-control" id="content-description" rows="3" v-model="newContent.description" required></textarea>
              </div>
              
              <div class="mb-3">
                <label for="content-file" class="form-label">上传文件</label>
                <input type="file" class="form-control" id="content-file" @change="handleContentFileUpload" required>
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
    
    <!-- 添加测验模态框 -->
    <div class="modal fade" id="addQuizModal" tabindex="-1" aria-labelledby="addQuizModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="addQuizModalLabel">添加测验</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveQuiz">
              <div class="row">
                <div class="col-md-6">
                  <div class="mb-3">
                    <label for="quiz-title" class="form-label">测验标题</label>
                    <input type="text" class="form-control" id="quiz-title" v-model="newQuiz.title" required>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <label for="quiz-type" class="form-label">测验类型</label>
                    <select class="form-select" id="quiz-type" v-model="newQuiz.type" required>
                      <option value="quiz">测验</option>
                      <option value="exam">考试</option>
                      <option value="assignment">作业</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div class="row">
                <div class="col-md-6">
                  <div class="mb-3">
                    <label for="quiz-duration" class="form-label">时长（分钟）</label>
                    <input type="number" class="form-control" id="quiz-duration" v-model="newQuiz.duration" min="1" required>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <label for="quiz-total-score" class="form-label">总分</label>
                    <input type="number" class="form-control" id="quiz-total-score" v-model="newQuiz.totalScore" min="1" required>
                  </div>
                </div>
              </div>
              
              <div class="mb-3">
                <label for="quiz-description" class="form-label">测验描述</label>
                <textarea class="form-control" id="quiz-description" rows="3" v-model="newQuiz.description" required></textarea>
              </div>
              
              <div class="mb-3">
                <label class="form-label">题目</label>
                <div class="border rounded p-3 mb-2" v-for="(question, index) in newQuiz.questions" :key="index">
                  <div class="d-flex justify-content-between align-items-center mb-2">
                    <h6>题目 {{ index + 1 }}</h6>
                    <button type="button" class="btn btn-sm btn-outline-danger" @click="removeQuestion(index)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                  <div class="mb-2">
                    <label class="form-label">题干</label>
                    <textarea class="form-control" v-model="question.text" rows="2" required></textarea>
                  </div>
                  <div class="mb-2">
                    <label class="form-label">题目类型</label>
                    <select class="form-select" v-model="question.type" @change="resetQuestionOptions(question)">
                      <option value="single-choice">单选题</option>
                      <option value="multiple-choice">多选题</option>
                      <option value="true-false">判断题</option>
                      <option value="fill-blank">填空题</option>
                      <option value="essay">简答题</option>
                    </select>
                  </div>
                  <div v-if="question.type === 'single-choice' || question.type === 'multiple-choice'">
                    <label class="form-label">选项</label>
                    <div class="mb-2" v-for="(option, optionIndex) in question.options" :key="optionIndex">
                      <div class="input-group">
                        <input type="text" class="form-control" v-model="option.text" placeholder="选项内容" required>
                        <div class="input-group-text" v-if="question.type === 'single-choice'">
                          <input class="form-check-input" type="radio" :name="'correct-' + index" :value="optionIndex" v-model="question.correctAnswer">
                        </div>
                        <div class="input-group-text" v-else>
                          <input class="form-check-input" type="checkbox" :value="optionIndex" v-model="question.correctAnswers">
                        </div>
                        <button class="btn btn-outline-danger" type="button" @click="removeOption(question, optionIndex)">
                          <i class="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                    <button type="button" class="btn btn-sm btn-outline-primary" @click="addOption(question)">
                      <i class="bi bi-plus-circle"></i> 添加选项
                    </button>
                  </div>
                  <div v-else-if="question.type === 'true-false'">
                    <label class="form-label">正确答案</label>
                    <div>
                      <div class="form-check form-check-inline">
                        <input class="form-check-input" type="radio" :name="'tf-' + index" id="tf-true" value="true" v-model="question.correctAnswer">
                        <label class="form-check-label" for="tf-true">正确</label>
                      </div>
                      <div class="form-check form-check-inline">
                        <input class="form-check-input" type="radio" :name="'tf-' + index" id="tf-false" value="false" v-model="question.correctAnswer">
                        <label class="form-check-label" for="tf-false">错误</label>
                      </div>
                    </div>
                  </div>
                  <div v-else-if="question.type === 'fill-blank'">
                    <label class="form-label">正确答案</label>
                    <input type="text" class="form-control" v-model="question.correctAnswer" required>
                  </div>
                  <div v-else-if="question.type === 'essay'">
                    <label class="form-label">参考答案</label>
                    <textarea class="form-control" v-model="question.referenceAnswer" rows="3"></textarea>
                  </div>
                  <div class="mb-2">
                    <label class="form-label">分值</label>
                    <input type="number" class="form-control" v-model="question.score" min="1" required>
                  </div>
                </div>
                <button type="button" class="btn btn-sm btn-outline-primary" @click="addQuestion">
                  <i class="bi bi-plus-circle"></i> 添加题目
                </button>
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
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { Modal } from 'bootstrap'

export default {
  name: 'CourseManagement',
  data() {
    return {
      searchQuery: '',
      activeFilter: 'all',
      currentPage: 1,
      totalPages: 5,
      courses: [
        {
          id: 1,
          title: '高等数学',
          type: 'public',
          level: 'intermediate',
          createDate: '2023-01-15',
          status: 'published',
          description: '微积分基础课程，涵盖极限、导数、积分等核心概念',
          image: 'https://picsum.photos/seed/math/400/200.jpg'
        },
        {
          id: 2,
          title: '线性代数',
          type: 'public',
          level: 'intermediate',
          createDate: '2023-02-10',
          status: 'published',
          description: '矩阵运算、向量空间、线性变换等线性代数核心内容',
          image: 'https://picsum.photos/seed/algebra/400/200.jpg'
        },
        {
          id: 3,
          title: '概率论与数理统计',
          type: 'public',
          level: 'intermediate',
          createDate: '2023-03-05',
          status: 'published',
          description: '概率分布、随机变量、假设检验等统计学基础',
          image: 'https://picsum.photos/seed/probability/400/200.jpg'
        },
        {
          id: 4,
          title: '数据结构与算法',
          type: 'major',
          level: 'advanced',
          createDate: '2023-04-20',
          status: 'published',
          description: '常用数据结构与算法设计，提升编程能力',
          image: 'https://picsum.photos/seed/algorithm/400/200.jpg'
        },
        {
          id: 5,
          title: '机器学习基础',
          type: 'major',
          level: 'advanced',
          createDate: '2023-05-15',
          status: 'draft',
          description: '机器学习基本概念与常用算法',
          image: 'https://picsum.photos/seed/ml/400/200.jpg'
        }
      ],
      newCourse: {
        title: '',
        type: 'public',
        level: 'beginner',
        status: 'draft',
        description: '',
        image: null,
        imagePreview: null
      },
      editingCourse: {
        id: null,
        title: '',
        type: 'public',
        level: 'beginner',
        status: 'draft',
        description: '',
        image: null,
        imagePreview: null
      },
      deletingCourse: {
        id: null,
        title: ''
      },
      currentCourse: {},
      chapters: [],
      contents: [],
      quizzes: [],
      newChapter: {
        title: '',
        description: '',
        order: 1
      },
      newContent: {
        title: '',
        type: 'video',
        chapterId: '',
        description: '',
        file: null
      },
      newQuiz: {
        title: '',
        type: 'quiz',
        duration: 30,
        totalScore: 100,
        description: '',
        questions: []
      },
      addCourseModal: null,
      editCourseModal: null,
      deleteCourseModal: null,
      contentManagementModal: null,
      addChapterModal: null,
      addContentModal: null,
      addQuizModal: null
    }
  },
  computed: {
    ...mapGetters('auth', ['user']),
    filteredCourses() {
      let result = this.courses
      
      // 根据筛选条件过滤
      if (this.activeFilter !== 'all') {
        result = result.filter(course => course.type === this.activeFilter)
      }
      
      // 根据搜索词过滤
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        result = result.filter(course => 
          course.title.toLowerCase().includes(query) || 
          course.description.toLowerCase().includes(query)
        )
      }
      
      return result
    }
  },
  methods: {
    ...mapActions('admin', ['fetchCourses', 'createCourse', 'updateCourseData', 'deleteCourseData']),
    handleImageUpload(event) {
      const file = event.target.files[0]
      if (file) {
        this.newCourse.image = file
        this.newCourse.imagePreview = URL.createObjectURL(file)
      }
    },
    handleEditImageUpload(event) {
      const file = event.target.files[0]
      if (file) {
        this.editingCourse.image = file
        this.editingCourse.imagePreview = URL.createObjectURL(file)
      }
    },
    handleContentFileUpload(event) {
      const file = event.target.files[0]
      if (file) {
        this.newContent.file = file
      }
    },
    addCourse() {
      // 模拟添加课程
      const newId = Math.max(...this.courses.map(c => c.id)) + 1
      this.courses.push({
        id: newId,
        title: this.newCourse.title,
        type: this.newCourse.type,
        level: this.newCourse.level,
        createDate: new Date().toISOString().split('T')[0],
        status: this.newCourse.status,
        description: this.newCourse.description,
        image: this.newCourse.imagePreview || 'https://picsum.photos/seed/course' + newId + '/400/200.jpg'
      })
      
      // 重置表单
      this.newCourse = {
        title: '',
        type: 'public',
        level: 'beginner',
        status: 'draft',
        description: '',
        image: null,
        imagePreview: null
      }
      
      // 关闭模态框
      this.addCourseModal.hide()
      
      // 显示成功消息
      this.$store.dispatch('setError', { message: '课程添加成功', type: 'success' })
    },
    editCourse(course) {
      this.editingCourse = { 
        ...course, 
        imagePreview: course.image 
      }
      this.editCourseModal.show()
    },
    updateCourse() {
      // 查找课程索引
      const index = this.courses.findIndex(c => c.id === this.editingCourse.id)
      
      if (index !== -1) {
        // 更新课程数据
        this.courses[index] = {
          ...this.courses[index],
          title: this.editingCourse.title,
          type: this.editingCourse.type,
          level: this.editingCourse.level,
          status: this.editingCourse.status,
          description: this.editingCourse.description,
          image: this.editingCourse.imagePreview
        }
        
        // 关闭模态框
        this.editCourseModal.hide()
        
        // 显示成功消息
        this.$store.dispatch('setError', { message: '课程更新成功', type: 'success' })
      }
    },
    confirmDelete(course) {
      this.deletingCourse = {
        id: course.id,
        title: course.title
      }
      this.deleteCourseModal.show()
    },
    deleteCourse() {
      // 从课程列表中删除
      this.courses = this.courses.filter(c => c.id !== this.deletingCourse.id)
      
      // 关闭模态框
      this.deleteCourseModal.hide()
      
      // 显示成功消息
      this.$store.dispatch('setError', { message: '课程删除成功', type: 'success' })
    },
    manageContent(course) {
      this.currentCourse = course
      
      // 模拟加载章节、内容和测验数据
      this.chapters = [
        {
          id: 1,
          title: '第一章：导数与微分',
          description: '导数的定义、求导法则、高阶导数',
          order: 1
        },
        {
          id: 2,
          title: '第二章：积分',
          description: '不定积分、定积分、积分应用',
          order: 2
        }
      ]
      
      this.contents = [
        {
          id: 1,
          title: '导数的定义',
          type: 'video',
          chapterId: 1,
          description: '导数的几何意义和物理意义'
        },
        {
          id: 2,
          title: '求导法则',
          type: 'document',
          chapterId: 1,
          description: '基本求导公式和求导法则'
        },
        {
          id: 3,
          title: '不定积分的概念',
          type: 'video',
          chapterId: 2,
          description: '原函数与不定积分的定义'
        }
      ]
      
      this.quizzes = [
        {
          id: 1,
          title: '导数与微分测验',
          type: 'quiz',
          duration: 30,
          totalScore: 100,
          description: '第一章导数与微分的测验',
          questionCount: 10
        },
        {
          id: 2,
          title: '积分测验',
          type: 'quiz',
          duration: 45,
          totalScore: 100,
          description: '第二章积分的测验',
          questionCount: 15
        }
      ]
      
      this.contentManagementModal.show()
    },
    getChapterName(chapterId) {
      const chapter = this.chapters.find(c => c.id === chapterId)
      return chapter ? chapter.title : '未知章节'
    },
    addChapter() {
      this.newChapter = {
        title: '',
        description: '',
        order: this.chapters.length + 1
      }
      this.addChapterModal.show()
    },
    saveChapter() {
      // 模拟添加章节
      const newId = Math.max(...this.chapters.map(c => c.id), 0) + 1
      this.chapters.push({
        id: newId,
        title: this.newChapter.title,
        description: this.newChapter.description,
        order: this.newChapter.order
      })
      
      // 关闭模态框
      this.addChapterModal.hide()
      
      // 显示成功消息
      this.$store.dispatch('setError', { message: '章节添加成功', type: 'success' })
    },
    editChapter(chapter) {
      // 实现编辑章节功能
      console.log('编辑章节:', chapter)
    },
    deleteChapter(chapterId) {
      // 从章节列表中删除
      this.chapters = this.chapters.filter(c => c.id !== chapterId)
      
      // 显示成功消息
      this.$store.dispatch('setError', { message: '章节删除成功', type: 'success' })
    },
    addContent() {
      this.newContent = {
        title: '',
        type: 'video',
        chapterId: '',
        description: '',
        file: null
      }
      this.addContentModal.show()
    },
    saveContent() {
      // 模拟添加内容
      const newId = Math.max(...this.contents.map(c => c.id), 0) + 1
      this.contents.push({
        id: newId,
        title: this.newContent.title,
        type: this.newContent.type,
        chapterId: parseInt(this.newContent.chapterId),
        description: this.newContent.description
      })
      
      // 关闭模态框
      this.addContentModal.hide()
      
      // 显示成功消息
      this.$store.dispatch('setError', { message: '内容添加成功', type: 'success' })
    },
    editContent(content) {
      // 实现编辑内容功能
      console.log('编辑内容:', content)
    },
    deleteContent(contentId) {
      // 从内容列表中删除
      this.contents = this.contents.filter(c => c.id !== contentId)
      
      // 显示成功消息
      this.$store.dispatch('setError', { message: '内容删除成功', type: 'success' })
    },
    addQuiz() {
      this.newQuiz = {
        title: '',
        type: 'quiz',
        duration: 30,
        totalScore: 100,
        description: '',
        questions: []
      }
      this.addQuizModal.show()
    },
    saveQuiz() {
      // 模拟添加测验
      const newId = Math.max(...this.quizzes.map(q => q.id), 0) + 1
      this.quizzes.push({
        id: newId,
        title: this.newQuiz.title,
        type: this.newQuiz.type,
        duration: this.newQuiz.duration,
        totalScore: this.newQuiz.totalScore,
        description: this.newQuiz.description,
        questionCount: this.newQuiz.questions.length
      })
      
      // 关闭模态框
      this.addQuizModal.hide()
      
      // 显示成功消息
      this.$store.dispatch('setError', { message: '测验添加成功', type: 'success' })
    },
    editQuiz(quiz) {
      // 实现编辑测验功能
      console.log('编辑测验:', quiz)
    },
    deleteQuiz(quizId) {
      // 从测验列表中删除
      this.quizzes = this.quizzes.filter(q => q.id !== quizId)
      
      // 显示成功消息
      this.$store.dispatch('setError', { message: '测验删除成功', type: 'success' })
    },
    addQuestion() {
      this.newQuiz.questions.push({
        text: '',
        type: 'single-choice',
        options: [
          { text: '' },
          { text: '' }
        ],
        correctAnswer: 0,
        correctAnswers: [],
        score: 10
      })
    },
    removeQuestion(index) {
      this.newQuiz.questions.splice(index, 1)
    },
    addOption(question) {
      question.options.push({ text: '' })
    },
    removeOption(question, index) {
      question.options.splice(index, 1)
    },
    resetQuestionOptions(question) {
      if (question.type === 'single-choice') {
        question.options = [
          { text: '' },
          { text: '' }
        ]
        question.correctAnswer = 0
        question.correctAnswers = []
      } else if (question.type === 'multiple-choice') {
        question.options = [
          { text: '' },
          { text: '' }
        ]
        question.correctAnswer = null
        question.correctAnswers = []
      } else if (question.type === 'true-false') {
        question.correctAnswer = 'true'
      } else if (question.type === 'fill-blank') {
        question.correctAnswer = ''
      } else if (question.type === 'essay') {
        question.referenceAnswer = ''
      }
    }
  },
  mounted() {
    this.fetchCourses()
    
    // 初始化模态框
    this.addCourseModal = new Modal(document.getElementById('addCourseModal'))
    this.editCourseModal = new Modal(document.getElementById('editCourseModal'))
    this.deleteCourseModal = new Modal(document.getElementById('deleteCourseModal'))
    this.contentManagementModal = new Modal(document.getElementById('contentManagementModal'))
    this.addChapterModal = new Modal(document.getElementById('addChapterModal'))
    this.addContentModal = new Modal(document.getElementById('addContentModal'))
    this.addQuizModal = new Modal(document.getElementById('addQuizModal'))
  }
}
</script>

<style scoped>
.course-management .card {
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

.list-group-item {
  border-left: none;
  border-right: none;
}

.list-group-item:first-child {
  border-top: none;
}

.list-group-item:last-child {
  border-bottom: none;
}
</style>
