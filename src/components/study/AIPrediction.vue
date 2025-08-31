<template>
    <div class="ai-prediction">
      <div class="row">
        <div class="col-md-8">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">AI 智能押题</h5>
            </div>
            <div class="card-body">
              <div class="ai-selection">
                <div class="mb-3">
                  <label for="subject" class="form-label">选择科目</label>
                  <select class="form-select" id="subject" v-model="selectedSubject" @change="loadQuestions">
                    <option value="">请选择科目</option>
                    <option value="math">高等数学</option>
                    <option value="algebra">线性代数</option>
                    <option value="probability">概率论与数理统计</option>
                    <option value="algorithm">数据结构与算法</option>
                    <option value="ml">机器学习</option>
                  </select>
                </div>
                
                <div class="mb-3">
                  <label for="difficulty" class="form-label">难度级别</label>
                  <div class="btn-group w-100" role="group">
                    <input type="radio" class="btn-check" name="difficulty" id="difficulty-easy" value="easy" v-model="selectedDifficulty">
                    <label class="btn btn-outline-primary" for="difficulty-easy">简单</label>
                    
                    <input type="radio" class="btn-check" name="difficulty" id="difficulty-medium" value="medium" v-model="selectedDifficulty">
                    <label class="btn btn-outline-primary" for="difficulty-medium">中等</label>
                    
                    <input type="radio" class="btn-check" name="difficulty" id="difficulty-hard" value="hard" v-model="selectedDifficulty">
                    <label class="btn btn-outline-primary" for="difficulty-hard">困难</label>
                  </div>
                </div>
                
                <div class="mb-3">
                  <label for="question-type" class="form-label">题目类型</label>
                  <div class="btn-group w-100" role="group">
                    <input type="radio" class="btn-check" name="question-type" id="type-single" value="single" v-model="selectedType">
                    <label class="btn btn-outline-primary" for="type-single">单选题</label>
                    
                    <input type="radio" class="btn-check" name="question-type" id="type-multiple" value="multiple" v-model="selectedType">
                    <label class="btn btn-outline-primary" for="type-multiple">多选题</label>
                    
                    <input type="radio" class="btn-check" name="question-type" id="type-judgment" value="judgment" v-model="selectedType">
                    <label class="btn btn-outline-primary" for="type-judgment">判断题</label>
                    
                    <input type="radio" class="btn-check" name="question-type" id="type-fill" value="fill" v-model="selectedType">
                    <label class="btn btn-outline-primary" for="type-fill">填空题</label>
                  </div>
                </div>
                
                <div class="mb-3">
                  <label for="question-count" class="form-label">题目数量</label>
                  <div class="input-group">
                    <input type="number" class="form-control" id="question-count" v-model="questionCount" min="1" max="20">
                    <button class="btn btn-primary" @click="generateQuestions">生成题目</button>
                  </div>
                </div>
              </div>
              
              <div v-if="loading" class="text-center py-5">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">加载中...</span>
                </div>
                <p class="mt-2">AI 正在为您生成题目，请稍候...</p>
              </div>
              
              <div v-else-if="questions.length > 0">
                <div class="question-list">
                  <div class="question-item" v-for="(question, index) in questions" :key="question.id">
                    <div class="question-header">
                      <span class="question-number">{{ index + 1 }}.</span>
                      <span class="question-type">{{ getQuestionTypeText(question.type) }}</span>
                      <span class="question-difficulty" :class="getDifficultyClass(question.difficulty)">
                        {{ getDifficultyText(question.difficulty) }}
                      </span>
                    </div>
                    
                    <div class="question-content">
                      <p>{{ question.text }}</p>
                      
                      <div v-if="question.type === 'single' || question.type === 'multiple'" class="question-options">
                        <div class="form-check" v-for="(option, optionIndex) in question.options" :key="optionIndex">
                          <input class="form-check-input" 
                                 :type="question.type === 'single' ? 'radio' : 'checkbox'" 
                                 :name="'question-' + question.id" 
                                 :id="'option-' + question.id + '-' + optionIndex"
                                 v-model="userAnswers[question.id]"
                                 :value="optionIndex">
                          <label class="form-check-label" :for="'option-' + question.id + '-' + optionIndex">
                            {{ option }}
                          </label>
                        </div>
                      </div>
                      
                      <div v-else-if="question.type === 'judgment'" class="question-options">
                        <div class="form-check form-check-inline">
                          <input class="form-check-input" 
                                 type="radio" 
                                 :name="'question-' + question.id" 
                                 :id="'judgment-true-' + question.id"
                                 v-model="userAnswers[question.id]"
                                 value="true">
                          <label class="form-check-label" :for="'judgment-true-' + question.id">
                            正确
                          </label>
                        </div>
                        <div class="form-check form-check-inline">
                          <input class="form-check-input" 
                                 type="radio" 
                                 :name="'question-' + question.id" 
                                 :id="'judgment-false-' + question.id"
                                 v-model="userAnswers[question.id]"
                                 value="false">
                          <label class="form-check-label" :for="'judgment-false-' + question.id">
                            错误
                          </label>
                        </div>
                      </div>
                      
                      <div v-else-if="question.type === 'fill'" class="question-options">
                        <input type="text" 
                               class="form-control" 
                               v-model="userAnswers[question.id]"
                               placeholder="请输入答案">
                      </div>
                    </div>
                    
                    <div class="question-footer">
                      <button class="btn btn-sm btn-outline-primary" @click="showAnalysis(question)">
                        <i class="bi bi-lightbulb"></i> 解析
                      </button>
                      <button class="btn btn-sm btn-outline-secondary ms-2" @click="markQuestion(question)">
                        <i class="bi bi-bookmark"></i> 标记
                      </button>
                    </div>
                    
                    <div class="question-analysis" v-if="showAnalysisFor === question.id">
                      <h6>题目解析</h6>
                      <p>{{ question.analysis }}</p>
                      <div class="correct-answer">
                        <strong>正确答案：</strong>
                        <span v-if="question.type === 'single' || question.type === 'multiple'">
                          {{ formatAnswer(question.correctAnswer, question.type) }}
                        </span>
                        <span v-else-if="question.type === 'judgment'">
                          {{ question.correctAnswer ? '正确' : '错误' }}
                        </span>
                        <span v-else-if="question.type === 'fill'">
                          {{ question.correctAnswer }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="text-center mt-4">
                  <button class="btn btn-primary" @click="submitAnswers" :disabled="!allAnswered">
                    提交答案
                  </button>
                  <button class="btn btn-outline-secondary ms-2" @click="resetQuestions">
                    重置
                  </button>
                </div>
              </div>
              
              <div v-else class="empty-state">
                <div class="text-center py-5">
                  <i class="bi bi-robot fa-3x text-muted mb-3"></i>
                  <h5>AI 智能押题</h5>
                  <p class="text-muted">选择科目和难度，AI 将为您生成个性化题目</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-4">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">学习统计</h5>
            </div>
            <div class="card-body">
              <div class="stats-list">
                <div class="stat-item">
                  <div class="stat-icon bg-primary">
                    <i class="bi bi-clipboard-check"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.totalQuestions }}</div>
                    <div class="stat-label">总题数</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-success">
                    <i class="bi bi-check-circle"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.correctRate }}%</div>
                    <div class="stat-label">正确率</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-info">
                    <i class="bi bi-clock-history"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.avgTime }}秒</div>
                    <div class="stat-label">平均用时</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-warning">
                    <i class="bi bi-fire"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.streak }}天</div>
                    <div class="stat-label">连续答题</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">错题本</h5>
            </div>
            <div class="card-body">
              <div v-if="wrongQuestions.length > 0" class="wrong-questions">
                <div class="wrong-question-item" v-for="question in wrongQuestions" :key="question.id" @click="reviewQuestion(question)">
                  <div class="wrong-question-header">
                    <span class="wrong-question-subject">{{ getSubjectText(question.subject) }}</span>
                    <span class="wrong-question-type">{{ getQuestionTypeText(question.type) }}</span>
                  </div>
                  <div class="wrong-question-content">
                    <p>{{ question.text }}</p>
                  </div>
                  <div class="wrong-question-footer">
                    <span class="wrong-question-date">{{ formatDate(question.date) }}</span>
                    <span class="wrong-question-count">错误次数: {{ question.wrongCount }}</span>
                  </div>
                </div>
              </div>
              
              <div v-else class="empty-state">
                <div class="text-center py-3">
                  <i class="bi bi-check-circle fa-2x text-success mb-2"></i>
                  <p>暂无错题</p>
                </div>
              </div>
              
              <div class="text-center mt-3">
                <button class="btn btn-sm btn-outline-primary" @click="viewAllWrongQuestions">
                  查看全部
                </button>
              </div>
            </div>
          </div>
          
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">学习建议</h5>
            </div>
            <div class="card-body">
              <div class="suggestion-list">
                <div class="suggestion-item" v-for="suggestion in suggestions" :key="suggestion.id">
                  <div class="suggestion-icon">
                    <i :class="getSuggestionIcon(suggestion.type)"></i>
                  </div>
                  <div class="suggestion-content">
                    <div class="suggestion-title">{{ suggestion.title }}</div>
                    <div class="suggestion-description">{{ suggestion.description }}</div>
                  </div>
                </div>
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
    name: 'AIPrediction',
    data() {
      return {
        selectedSubject: '',
        selectedDifficulty: 'medium',
        selectedType: 'single',
        questionCount: 5,
        loading: false,
        questions: [],
        userAnswers: {},
        showAnalysisFor: null,
        stats: {
          totalQuestions: 0,
          correctRate: 0,
          avgTime: 0,
          streak: 0
        },
        wrongQuestions: [
          {
            id: 1,
            subject: 'math',
            type: 'single',
            text: '函数 f(x) = x² 在 x = 2 处的导数是多少？',
            date: new Date(Date.now() - 86400000), // 1天前
            wrongCount: 3
          },
          {
            id: 2,
            subject: 'algorithm',
            type: 'multiple',
            text: '以下哪些排序算法的时间复杂度为 O(n log n)？',
            date: new Date(Date.now() - 172800000), // 2天前
            wrongCount: 2
          }
        ],
        suggestions: [
          {
            id: 1,
            type: 'weakness',
            title: '加强微积分练习',
            description: '您在微积分方面的错误率较高，建议多做相关练习'
          },
          {
            id: 2,
            type: 'time',
            title: '提高答题速度',
            description: '您的平均答题时间较长，建议加强练习提高速度'
          },
          {
            id: 3,
            type: 'review',
            title: '定期复习',
            description: '建议定期复习错题，巩固知识点'
          }
        ]
      }
    },
    computed: {
      allAnswered() {
        if (this.questions.length === 0) return false
        
        return this.questions.every(question => {
          return this.userAnswers[question.id] !== undefined && 
                 this.userAnswers[question.id] !== ''
        })
      }
    },
    methods: {
      ...mapActions('study', ['generateAIQuestions', 'submitAIAnswers', 'markQuestion']),
      async loadQuestions() {
        if (!this.selectedSubject) return
        
        try {
          this.loading = true
          
          // 模拟加载问题
          setTimeout(() => {
            this.questions = this.generateMockQuestions()
            this.userAnswers = {}
            this.loading = false
          }, 1000)
        } catch (error) {
          console.error('加载题目失败:', error)
          this.$store.dispatch('setError', { message: '加载题目失败', type: 'danger' })
          this.loading = false
        }
      },
      generateMockQuestions() {
        const questions = []
        
        for (let i = 0; i < this.questionCount; i++) {
          const question = {
            id: Date.now() + i,
            subject: this.selectedSubject,
            type: this.selectedType,
            difficulty: this.selectedDifficulty,
            text: this.getMockQuestionText(this.selectedSubject, this.selectedType),
            options: this.getMockOptions(this.selectedType),
            correctAnswer: this.getMockCorrectAnswer(this.selectedType),
            analysis: this.getMockAnalysis(this.selectedSubject)
          }
          
          questions.push(question)
        }
        
        return questions
      },
      getMockQuestionText(subject, type) {
        const questions = {
          math: {
            single: '函数 f(x) = x² 在 x = 2 处的导数是多少？',
            multiple: '以下哪些函数在区间 [0, 1] 上是可积的？',
            judgment: '如果函数 f(x) 在点 x₀ 处可导，则 f(x) 在点 x₀ 处连续。',
            fill: '函数 f(x) = sin(x) 的导数是 ______。'
          },
          algebra: {
            single: '矩阵 AB 的第 i 行第 j 列元素等于矩阵 A 的第 i 行与矩阵 B 的第 j 列的 ______。',
            multiple: '以下哪些关于矩阵运算的说法是正确的？',
            judgment: '对于任意两个同阶方阵 A 和 B，都有 AB = BA。',
            fill: '矩阵 A 的秩等于其行向量组的 ______。'
          },
          probability: {
            single: '设随机变量 X 服从正态分布 N(μ, σ²)，则 E(X) = ______。',
            multiple: '以下哪些分布具有可加性？',
            judgment: '如果两个随机变量独立，则它们一定不相关。',
            fill: '设 X ~ B(n, p)，则 D(X) = ______。'
          },
          algorithm: {
            single: '快速排序的平均时间复杂度是 ______。',
            multiple: '以下哪些排序算法是稳定的？',
            judgment: '堆排序的空间复杂度是 O(1)。',
            fill: '深度优先搜索的时间复杂度是 ______。'
          },
          ml: {
            single: '在感知机模型中，激活函数通常使用 ______。',
            multiple: '以下哪些是常见的激活函数？',
            judgment: '神经网络中的所有参数都可以通过反向传播算法进行优化。',
            fill: '梯度下降法的收敛速度取决于 ______。'
          }
        }
        
        return questions[subject][type]
      },
      getMockOptions(type) {
        if (type === 'single') {
          return [
            '选项A',
            '选项B',
            '选项C',
            '选项D'
          ]
        } else if (type === 'multiple') {
          return [
            '选项A',
            '选项B',
            '选项C',
            '选项D',
            '选项E'
          ]
        }
        return []
      },
      getMockCorrectAnswer(type) {
        if (type === 'single') {
          return 0 // 选项A
        } else if (type === 'multiple') {
          return [0, 2] // 选项A和C
        } else if (type === 'judgment') {
          return true
        } else if (type === 'fill') {
          return '正确答案'
        }
        return ''
      },
      getMockAnalysis(subject) {
        const analyses = {
          math: '本题考查函数的导数概念。根据导数的定义，f(x) = x² 的导数为 f\'(x) = 2x，因此在 x = 2 处的导数为 4。',
          algebra: '本题考查矩阵乘法的定义。矩阵乘法的计算方法是行乘以列，结果矩阵的行数等于第一个矩阵的行数，列数等于第二个矩阵的列数。',
          probability: '本题考查正态分布的期望。对于正态分布 N(μ, σ²)，其期望 E(X) = μ。',
          algorithm: '本题考查快速排序的时间复杂度。快速排序的平均时间复杂度为 O(n log n)，最坏情况下为 O(n²)。',
          ml: '本题考查感知机模型。感知机模型通常使用符号函数或 sigmoid 函数作为激活函数。'
        }
        
        return analyses[subject]
      },
      generateQuestions() {
        this.loadQuestions()
      },
      getQuestionTypeText(type) {
        switch (type) {
          case 'single':
            return '单选题'
          case 'multiple':
            return '多选题'
          case 'judgment':
            return '判断题'
          case 'fill':
            return '填空题'
          default:
            return '未知'
        }
      },
      getDifficultyText(difficulty) {
        switch (difficulty) {
          case 'easy':
            return '简单'
          case 'medium':
            return '中等'
          case 'hard':
            return '困难'
          default:
            return '未知'
        }
      },
      getDifficultyClass(difficulty) {
        switch (difficulty) {
          case 'easy':
            return 'text-success'
          case 'medium':
            return 'text-warning'
          case 'hard':
            return 'text-danger'
          default:
            return 'text-secondary'
        }
      },
      getSubjectText(subject) {
        switch (subject) {
          case 'math':
            return '高等数学'
          case 'algebra':
            return '线性代数'
          case 'probability':
            return '概率论与数理统计'
          case 'algorithm':
            return '数据结构与算法'
          case 'ml':
            return '机器学习'
          default:
            return '未知'
        }
      },
      formatAnswer(answer, type) {
        if (type === 'single') {
          return ['A', 'B', 'C', 'D'][answer]
        } else if (type === 'multiple') {
          return answer.map(index => ['A', 'B', 'C', 'D', 'E'][index]).join(', ')
        }
        return answer
      },
      showAnalysis(question) {
        if (this.showAnalysisFor === question.id) {
          this.showAnalysisFor = null
        } else {
          this.showAnalysisFor = question.id
        }
      },
      markQuestion(question) {
        // 标记题目
        this.markQuestion(question.id)
          .then(() => {
            this.$store.dispatch('setError', { message: '题目已标记', type: 'success' })
          })
          .catch(error => {
            console.error('标记题目失败:', error)
            this.$store.dispatch('setError', { message: '标记题目失败', type: 'danger' })
          })
      },
      async submitAnswers() {
        if (!this.allAnswered) {
          this.$store.dispatch('setError', { message: '请完成所有题目', type: 'warning' })
          return
        }
        
        try {
          const result = await this.submitAIAnswers({
            questions: this.questions,
            answers: this.userAnswers
          })
          
          // 更新统计数据
          this.stats = result.stats
          
          // 显示结果
          this.$store.dispatch('setError', { 
            message: `答题完成！正确率: ${result.stats.correctRate}%`, 
            type: 'success' 
          })
        } catch (error) {
          console.error('提交答案失败:', error)
          this.$store.dispatch('setError', { message: '提交答案失败', type: 'danger' })
        }
      },
      resetQuestions() {
        this.questions = []
        this.userAnswers = {}
        this.showAnalysisFor = null
      },
      reviewQuestion(question) {
        // 复习题目
        this.$store.dispatch('setError', { message: '复习题目功能正在开发中', type: 'info' })
      },
      viewAllWrongQuestions() {
        // 查看所有错题
        this.$store.dispatch('setError', { message: '错题本功能正在开发中', type: 'info' })
      },
      formatDate(date) {
        if (!date) return ''
        
        const d = new Date(date)
        return `${d.getMonth() + 1}月${d.getDate()}日`
      },
      getSuggestionIcon(type) {
        switch (type) {
          case 'weakness':
            return 'bi bi-exclamation-triangle text-warning'
          case 'time':
            return 'bi bi-clock text-info'
          case 'review':
            return 'bi bi-arrow-repeat text-primary'
          default:
            return 'bi bi-lightbulb text-secondary'
        }
      }
    }
  }
  </script>
  
  <style scoped>
  .ai-prediction .card {
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  }
  
  .ai-selection .form-select {
    margin-bottom: 1rem;
  }
  
  .btn-check:checked + .btn-outline-primary {
    background-color: #4e73df;
    border-color: #4e73df;
    color: white;
  }
  
  .question-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .question-item {
    border: 1px solid #e3e6f0;
    border-radius: 0.35rem;
    padding: 1rem;
    background-color: #fff;
  }
  
  .question-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
  }
  
  .question-number {
    font-weight: 600;
    color: #4e73df;
  }
  
  .question-type {
    padding: 0.25rem 0.5rem;
    background-color: #e9ecef;
    border-radius: 0.25rem;
    font-size: 0.8rem;
  }
  
  .question-difficulty {
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    font-size: 0.8rem;
  }
  
  .question-content {
    margin-bottom: 1rem;
  }
  
  .question-options {
    margin-bottom: 1rem;
  }
  
  .question-footer {
    display: flex;
    justify-content: flex-end;
  }
  
  .question-analysis {
    margin-top: 1rem;
    padding: 1rem;
    background-color: #f8f9fc;
    border-radius: 0.35rem;
  }
  
  .correct-answer {
    margin-top: 0.5rem;
    font-weight: 600;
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
  
  .wrong-questions {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .wrong-question-item {
    padding: 0.75rem;
    background-color: #f8f9fc;
    border-radius: 0.35rem;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  
  .wrong-question-item:hover {
    background-color: #e9ecef;
  }
  
  .wrong-question-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }
  
  .wrong-question-subject {
    padding: 0.25rem 0.5rem;
    background-color: #4e73df;
    color: white;
    border-radius: 0.25rem;
    font-size: 0.8rem;
  }
  
  .wrong-question-type {
    padding: 0.25rem 0.5rem;
    background-color: #e9ecef;
    border-radius: 0.25rem;
    font-size: 0.8rem;
  }
  
  .wrong-question-content {
    margin-bottom: 0.5rem;
  }
  
  .wrong-question-content p {
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .wrong-question-footer {
    display: flex;
    justify-content: space-between;
    font-size: 0.8rem;
    color: #6c757d;
  }
  
  .suggestion-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .suggestion-item {
    display: flex;
    align-items: flex-start;
  }
  
  .suggestion-icon {
    margin-right: 1rem;
    font-size: 1.2rem;
  }
  
  .suggestion-content {
    flex-grow: 1;
  }
  
  .suggestion-title {
    font-weight: 500;
    margin-bottom: 0.25rem;
  }
  
  .suggestion-description {
    font-size: 0.9rem;
    color: #6c757d;
  }
  
  .empty-state {
    background-color: #f8f9fc;
    border-radius: 0.35rem;
  }
  </style>
  