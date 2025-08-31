<template>
    <div class="recite-mode">
      <div class="row">
        <div class="col-md-8">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">背诵模式</h5>
            </div>
            <div class="card-body">
              <div class="recite-selection">
                <div class="mb-3">
                  <label for="subject" class="form-label">选择科目</label>
                  <select class="form-select" id="subject" v-model="selectedSubject" @change="loadCards">
                    <option value="">请选择科目</option>
                    <option value="math">高等数学</option>
                    <option value="algebra">线性代数</option>
                    <option value="probability">概率论与数理统计</option>
                    <option value="algorithm">数据结构与算法</option>
                    <option value="ml">机器学习</option>
                  </select>
                </div>
                
                <div class="mb-3">
                  <label for="card-type" class="form-label">卡片类型</label>
                  <div class="btn-group w-100" role="group">
                    <input type="radio" class="btn-check" name="card-type" id="type-formula" value="formula" v-model="selectedType">
                    <label class="btn btn-outline-primary" for="type-formula">公式</label>
                    
                    <input type="radio" class="btn-check" name="card-type" id="type-definition" value="definition" v-model="selectedType">
                    <label class="btn btn-outline-primary" for="type-definition">定义</label>
                    
                    <input type="radio" class="btn-check" name="card-type" id="type-theorem" value="theorem" v-model="selectedType">
                    <label class="btn btn-outline-primary" for="type-theorem">定理</label>
                    
                    <input type="radio" class="btn-check" name="card-type" id="type-concept" value="concept" v-model="selectedType">
                    <label class="btn btn-outline-primary" for="type-concept">概念</label>
                  </div>
                </div>
                
                <div class="mb-3">
                  <label for="card-count" class="form-label">卡片数量</label>
                  <div class="input-group">
                    <input type="number" class="form-control" id="card-count" v-model="cardCount" min="1" max="20">
                    <button class="btn btn-primary" @click="startRecite">开始背诵</button>
                  </div>
                </div>
              </div>
              
              <div v-if="loading" class="text-center py-5">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">加载中...</span>
                </div>
                <p class="mt-2">正在准备背诵卡片，请稍候...</p>
              </div>
              
              <div v-else-if="currentCard" class="recite-area">
                <div class="recite-progress mb-4">
                  <div class="d-flex justify-content-between mb-1">
                    <span>进度</span>
                    <span>{{ currentIndex + 1 }}/{{ cards.length }}</span>
                  </div>
                  <div class="progress">
                    <div class="progress-bar" role="progressbar" :style="{ width: progressPercentage + '%' }" :aria-valuenow="progressPercentage" aria-valuemin="0" aria-valuemax="100"></div>
                  </div>
                </div>
                
                <div class="recite-card">
                  <div class="card-front" v-if="showFront">
                    <div class="card-content">
                      <h5>{{ currentCard.front }}</h5>
                    </div>
                    <div class="card-actions">
                      <button class="btn btn-primary" @click="flipCard">
                        <i class="bi bi-arrow-repeat"></i> 翻转
                      </button>
                    </div>
                  </div>
                  
                  <div class="card-back" v-else>
                    <div class="card-content">
                      <h5>{{ currentCard.back }}</h5>
                      <div class="card-explanation" v-if="currentCard.explanation">
                        <h6>解释</h6>
                        <p>{{ currentCard.explanation }}</p>
                      </div>
                    </div>
                    <div class="card-actions">
                      <div class="action-buttons">
                        <button class="btn btn-danger" @click="markCard('hard')">
                          <i class="bi bi-x-circle"></i> 不会
                        </button>
                        <button class="btn btn-warning" @click="markCard('normal')">
                          <i class="bi bi-dash-circle"></i> 一般
                        </button>
                        <button class="btn btn-success" @click="markCard('easy')">
                          <i class="bi bi-check-circle"></i> 掌握
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="recite-stats mt-4">
                  <div class="row text-center">
                    <div class="col-4">
                      <div class="stat-value text-success">{{ stats.easy }}</div>
                      <div class="stat-label">掌握</div>
                    </div>
                    <div class="col-4">
                      <div class="stat-value text-warning">{{ stats.normal }}</div>
                      <div class="stat-label">一般</div>
                    </div>
                    <div class="col-4">
                      <div class="stat-value text-danger">{{ stats.hard }}</div>
                      <div class="stat-label">不会</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div v-else-if="completed" class="recite-completed">
                <div class="text-center py-5">
                  <i class="bi bi-check-circle fa-3x text-success mb-3"></i>
                  <h5>背诵完成</h5>
                  <p class="text-muted">恭喜您完成了本次背诵！</p>
                  <div class="completed-stats mt-3">
                    <div class="row text-center">
                      <div class="col-4">
                        <div class="stat-value">{{ stats.total }}</div>
                        <div class="stat-label">总卡片数</div>
                      </div>
                      <div class="col-4">
                        <div class="stat-value">{{ Math.round(stats.accuracy) }}%</div>
                        <div class="stat-label">正确率</div>
                      </div>
                      <div class="col-4">
                        <div class="stat-value">{{ stats.timeSpent }}分钟</div>
                        <div class="stat-label">用时</div>
                      </div>
                    </div>
                  </div>
                  <div class="mt-4">
                    <button class="btn btn-primary" @click="restartRecite">
                      <i class="bi bi-arrow-repeat"></i> 重新开始
                    </button>
                    <button class="btn btn-outline-secondary ms-2" @click="selectNewCards">
                      <i class="bi bi-plus-circle"></i> 选择新卡片
                    </button>
                  </div>
                </div>
              </div>
              
              <div v-else class="empty-state">
                <div class="text-center py-5">
                  <i class="bi bi-card-text fa-3x text-muted mb-3"></i>
                  <h5>背诵模式</h5>
                  <p class="text-muted">选择科目和卡片类型，开始高效记忆</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-4">
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">背诵技巧</h5>
            </div>
            <div class="card-body">
              <div class="tips-list">
                <div class="tip-item">
                  <div class="tip-icon">
                    <i class="bi bi-lightbulb text-warning"></i>
                  </div>
                  <div class="tip-content">
                    <div class="tip-title">间隔重复</div>
                    <div class="tip-description">根据遗忘曲线，合理安排复习间隔</div>
                  </div>
                </div>
                
                <div class="tip-item">
                  <div class="tip-icon">
                    <i class="bi bi-lightbulb text-warning"></i>
                  </div>
                  <div class="tip-content">
                    <div class="tip-title">主动回忆</div>
                    <div class="tip-description">先尝试回忆，再查看答案</div>
                  </div>
                </div>
                
                <div class="tip-item">
                  <div class="tip-icon">
                    <i class="bi bi-lightbulb text-warning"></i>
                  </div>
                  <div class="tip-content">
                    <div class="tip-title">分块学习</div>
                    <div class="tip-description">将大量内容分成小块进行记忆</div>
                  </div>
                </div>
                
                <div class="tip-item">
                  <div class="tip-icon">
                    <i class="bi bi-lightbulb text-warning"></i>
                  </div>
                  <div class="tip-content">
                    <div class="tip-title">多感官记忆</div>
                    <div class="tip-description">结合视觉、听觉等多种感官</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">学习统计</h5>
            </div>
            <div class="card-body">
              <div class="stats-list">
                <div class="stat-item">
                  <div class="stat-icon bg-primary">
                    <i class="bi bi-card-checklist"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.totalCards }}</div>
                    <div class="stat-label">总卡片数</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-success">
                    <i class="bi bi-check-circle"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.masteredCards }}</div>
                    <div class="stat-label">已掌握</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-info">
                    <i class="bi bi-clock-history"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.totalTime }}小时</div>
                    <div class="stat-label">总学习时间</div>
                  </div>
                </div>
                
                <div class="stat-item">
                  <div class="stat-icon bg-warning">
                    <i class="bi bi-fire"></i>
                  </div>
                  <div class="stat-content">
                    <div class="stat-value">{{ stats.streak }}天</div>
                    <div class="stat-label">连续背诵</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">我的卡片集</h5>
            </div>
            <div class="card-body">
              <div v-if="cardSets.length > 0" class="card-sets">
                <div class="card-set-item" v-for="set in cardSets" :key="set.id" @click="loadCardSet(set)">
                  <div class="card-set-header">
                    <div class="card-set-title">{{ set.name }}</div>
                    <div class="card-set-meta">
                      <span class="card-set-count">{{ set.cardCount }}张</span>
                      <span class="card-set-progress">{{ set.progress }}%</span>
                    </div>
                  </div>
                  <div class="card-set-progress">
                    <div class="progress">
                      <div class="progress-bar" role="progressbar" :style="{ width: set.progress + '%' }" :aria-valuenow="set.progress" aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div v-else class="empty-state">
                <div class="text-center py-3">
                  <i class="bi bi-folder2 fa-2x text-muted mb-2"></i>
                  <p>暂无卡片集</p>
                </div>
              </div>
              
              <div class="text-center mt-3">
                <button class="btn btn-sm btn-outline-primary" @click="createCardSet">
                  <i class="bi bi-plus-circle"></i> 创建卡片集
                </button>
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
    name: 'ReciteMode',
    data() {
      return {
        selectedSubject: '',
        selectedType: 'formula',
        cardCount: 10,
        loading: false,
        cards: [],
        currentIndex: 0,
        showFront: true,
        currentCard: null,
        completed: false,
        stats: {
          easy: 0,
          normal: 0,
          hard: 0,
          total: 0,
          accuracy: 0,
          timeSpent: 0,
          totalCards: 0,
          masteredCards: 0,
          totalTime: 0,
          streak: 0
        },
        cardSets: [
          {
            id: 1,
            name: '高等数学公式',
            cardCount: 20,
            progress: 75
          },
          {
            id: 2,
            name: '线性代数定义',
            cardCount: 15,
            progress: 60
          },
          {
            id: 3,
            name: '概率论定理',
            cardCount: 18,
            progress: 40
          }
        ]
      }
    },
    computed: {
      progressPercentage() {
        if (this.cards.length === 0) return 0
        return Math.round((this.currentIndex / this.cards.length) * 100)
      }
    },
    methods: {
      ...mapActions('study', ['getReciteCards', 'submitReciteResult']),
      async loadCards() {
        if (!this.selectedSubject) return
        
        try {
          this.loading = true
          
          // 模拟加载卡片
          setTimeout(() => {
            this.cards = this.generateMockCards()
            this.currentIndex = 0
            this.currentCard = this.cards[0]
            this.showFront = true
            this.completed = false
            this.stats = {
              easy: 0,
              normal: 0,
              hard: 0,
              total: this.cards.length,
              accuracy: 0,
              timeSpent: 0,
              totalCards: this.cards.length,
              masteredCards: 0,
              totalTime: 0,
              streak: 0
            }
            this.loading = false
          }, 1000)
        } catch (error) {
          console.error('加载卡片失败:', error)
          this.$store.dispatch('setError', { message: '加载卡片失败', type: 'danger' })
          this.loading = false
        }
      },
      generateMockCards() {
        const cards = []
        
        const cardData = {
          math: {
            formula: {
              front: '导数的定义',
              back: '函数 f(x) 在点 x₀ 处的导数定义为 f\'(x₀) = lim(h→0) [f(x₀+h) - f(x₀)] / h',
              explanation: '导数是函数在某一点的变化率，表示函数图像在该点的切线斜率。'
            },
            definition: {
              front: '连续函数',
              back: '函数 f(x) 在点 x₀ 处连续，当且仅当 lim(x→x₀) f(x) = f(x₀)',
              explanation: '连续函数的图像是一条连续不断的曲线，没有断点。'
            },
            theorem: {
              front: '拉格朗日中值定理',
              back: '如果函数 f(x) 在闭区间 [a, b] 上连续，在开区间 (a, b) 内可导，则存在 c ∈ (a, b)，使得 f\'(c) = [f(b) - f(a)] / (b - a)',
              explanation: '拉格朗日中值定理是微分学中的重要定理，它建立了函数值与导数之间的联系。'
            },
            concept: {
              front: '导数的几何意义',
              back: '函数 f(x) 在点 x₀ 处的导数 f\'(x₀) 表示函数图像在该点切线的斜率',
              explanation: '导数的几何意义是函数图像在某一点的切线斜率，它反映了函数在该点的变化率。'
            }
          },
          algebra: {
            formula: {
              front: '矩阵乘法的定义',
              back: '设 A 是 m×n 矩阵，B 是 n×p 矩阵，则 AB 是 m×p 矩阵，其第 i 行第 j 列元素为 ∑(k=1 to n) a_ik * b_kj',
              explanation: '矩阵乘法是线性代数中的基本运算，它不满足交换律，但满足结合律和分配律。'
            },
            definition: {
              front: '矩阵的秩',
              back: '矩阵的秩是指矩阵中线性无关的行向量或列向量的最大数目',
              explanation: '矩阵的秩是矩阵的重要属性，它反映了矩阵所表示的线性空间的维数。'
            },
            theorem: {
              front: '矩阵乘法的结合律',
              back: '对于任意矩阵 A、B、C，如果乘法有意义，则 (AB)C = A(BC)',
              explanation: '矩阵乘法满足结合律，但不满足交换律。'
            },
            concept: {
              front: '矩阵的逆',
              back: '对于 n 阶方阵 A，如果存在 n 阶方阵 B，使得 AB = BA = I，则称 B 为 A 的逆矩阵',
              explanation: '矩阵的逆是矩阵的重要概念，只有可逆矩阵才有逆矩阵。'
            }
          },
          probability: {
            formula: {
              front: '期望的定义',
              back: '离散型随机变量 X 的期望 E(X) = ∑(x * P(X=x))',
              explanation: '期望是随机变量的平均值，它反映了随机变量取值的集中趋势。'
            },
            definition: {
              front: '方差的定义',
              back: '随机变量 X 的方差 D(X) = E[(X - E(X))²]',
              explanation: '方差是随机变量与其期望的偏离程度的度量，反映了随机变量取值的离散程度。'
            },
            theorem: {
              front: '大数定律',
              back: '设 X₁, X₂, ..., Xₙ 是独立同分布的随机变量，且 E(Xᵢ) = μ，则当 n→∞ 时，(1/n)∑(i=1 to n) Xᵢ → μ',
              explanation: '大数定律是概率论中的重要定理，它说明了随机变量的平均值会收敛于其期望。'
            },
            concept: {
              front: '条件概率',
              back: '在事件 B 发生的条件下，事件 A 发生的概率 P(A|B) = P(AB) / P(B)',
              explanation: '条件概率是在已知一个事件发生的情况下，另一个事件发生的概率。'
            }
          },
          algorithm: {
            formula: {
              front: '快速排序的时间复杂度',
              back: '快速排序的平均时间复杂度为 O(n log n)，最坏情况下为 O(n²)',
              explanation: '快速排序是一种高效的排序算法，但在最坏情况下性能会下降。'
            },
            definition: {
              front: '二叉搜索树',
              back: '二叉搜索树是一种特殊的二叉树，对于任意节点，其左子树中的所有节点的值都小于该节点的值，右子树中的所有节点的值都大于该节点的值',
              explanation: '二叉搜索树是一种高效的数据结构，支持快速的查找、插入和删除操作。'
            },
            theorem: {
              front: '主定理',
              back: '对于递归关系 T(n) = aT(n/b) + f(n)，其中 a ≥ 1, b > 1，f(n) 是渐近正函数',
              explanation: '主定理是分析递归算法时间复杂度的重要工具，它提供了解决大多数递归关系的方法。'
            },
            concept: {
              front: '动态规划',
              back: '动态规划是一种通过把原问题分解为相对简单的子问题的方式求解复杂问题的方法',
              explanation: '动态规划通常用于求解最优化问题，它通过存储子问题的解来避免重复计算。'
            }
          },
          ml: {
            formula: {
              front: '感知机的激活函数',
              back: '感知机的激活函数通常使用符号函数或 sigmoid 函数',
              explanation: '激活函数是神经网络中的重要组成部分，它引入非线性，使神经网络能够学习复杂的模式。'
            },
            definition: {
              front: '过拟合',
              back: '过拟合是指模型在训练数据上表现很好，但在测试数据上表现较差的现象',
              explanation: '过拟合是机器学习中的常见问题，通常通过正则化、早停等方法来避免。'
            },
            theorem: {
              front: '通用近似定理',
              back: '一个具有足够多隐藏层神经元的前馈神经网络可以以任意精度逼近任何连续函数',
              explanation: '通用近似定理是神经网络的理论基础，它说明了神经网络的强大表达能力。'
            },
            concept: {
              front: '反向传播',
              back: '反向传播是一种用于训练神经网络的算法，通过计算损失函数对网络参数的梯度来更新参数',
              explanation: '反向传播是深度学习中的核心算法，它使得深度神经网络的训练成为可能。'
            }
          }
        }
        
        const subjectCards = cardData[this.selectedSubject]
        const typeCards = subjectCards[this.selectedType]
        
        for (let i = 0; i < this.cardCount; i++) {
          cards.push({
            id: Date.now() + i,
            front: typeCards.front,
            back: typeCards.back,
            explanation: typeCards.explanation
          })
        }
        
        return cards
      },
      startRecite() {
        this.loadCards()
      },
      flipCard() {
        this.showFront = !this.showFront
      },
      markCard(difficulty) {
        // 记录用户对当前卡片的掌握程度
        this.stats[difficulty]++
        
        // 提交结果
        this.submitReciteResult({
          cardId: this.currentCard.id,
          difficulty: difficulty
        })
          .then(() => {
            // 移动到下一张卡片
            this.nextCard()
          })
          .catch(error => {
            console.error('提交结果失败:', error)
            this.$store.dispatch('setError', { message: '提交结果失败', type: 'danger' })
          })
      },
      nextCard() {
        this.currentIndex++
        
        if (this.currentIndex >= this.cards.length) {
          // 背诵完成
          this.completed = true
          this.currentCard = null
          
          // 计算统计数据
          this.calculateStats()
        } else {
          // 显示下一张卡片
          this.currentCard = this.cards[this.currentIndex]
          this.showFront = true
        }
      },
      calculateStats() {
        const total = this.stats.easy + this.stats.normal + this.stats.hard
        const accuracy = Math.round((this.stats.easy / total) * 100)
        
        this.stats.accuracy = accuracy
        this.stats.total = total
        this.stats.timeSpent = Math.round(Math.random() * 10) + 5 // 模拟用时
      },
      restartRecite() {
        this.currentIndex = 0
        this.currentCard = this.cards[0]
        this.showFront = true
        this.completed = false
        this.stats = {
          easy: 0,
          normal: 0,
          hard: 0,
          total: this.cards.length,
          accuracy: 0,
          timeSpent: 0,
          totalCards: this.cards.length,
          masteredCards: 0,
          totalTime: 0,
          streak: 0
        }
      },
      selectNewCards() {
        this.cards = []
        this.currentCard = null
        this.completed = false
      },
      loadCardSet(set) {
        // 加载卡片集
        this.$store.dispatch('setError', { message: '加载卡片集功能正在开发中', type: 'info' })
      },
      createCardSet() {
        // 创建卡片集
        this.$store.dispatch('setError', { message: '创建卡片集功能正在开发中', type: 'info' })
      }
    }
  }
  </script>
  
  <style scoped>
  .recite-mode .card {
    box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15);
  }
  
  .recite-selection .form-select {
    margin-bottom: 1rem;
  }
  
  .btn-check:checked + .btn-outline-primary {
    background-color: #4e73df;
    border-color: #4e73df;
    color: white;
  }
  
  .recite-progress {
    margin-bottom: 1.5rem;
  }
  
  .recite-card {
    border: 1px solid #e3e6f0;
    border-radius: 0.35rem;
    overflow: hidden;
    margin-bottom: 1.5rem;
  }
  
  .card-front,
  .card-back {
    padding: 1.5rem;
    text-align: center;
    min-height: 200px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  
  .card-content {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .card-explanation {
    margin-top: 1rem;
    text-align: left;
  }
  
  .card-explanation h6 {
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .card-explanation p {
    font-size: 0.9rem;
    color: #6c757d;
  }
  
  .card-actions {
    margin-top: 1rem;
  }
  
  .action-buttons {
    display: flex;
    justify-content: space-between;
  }
  
  .recite-stats {
    margin-top: 1rem;
  }
  
  .recite-stats .stat-value {
    font-size: 1.5rem;
    font-weight: 600;
  }
  
  .recite-stats .stat-label {
    font-size: 0.9rem;
    color: #6c757d;
  }
  
  .recite-completed {
    text-align: center;
    padding: 2rem 0;
  }
  
  .completed-stats {
    margin-top: 1.5rem;
  }
  
  .completed-stats .stat-value {
    font-size: 1.2rem;
    font-weight: 600;
  }
  
  .completed-stats .stat-label {
    font-size: 0.9rem;
    color: #6c757d;
  }
  
  .tips-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .tip-item {
    display: flex;
    align-items: flex-start;
  }
  
  .tip-icon {
    margin-right: 1rem;
    font-size: 1.2rem;
  }
  
  .tip-content {
    flex-grow: 1;
  }
  
  .tip-title {
    font-weight: 500;
    margin-bottom: 0.25rem;
  }
  
  .tip-description {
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
  
  .card-sets {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .card-set-item {
    padding: 0.75rem;
    background-color: #f8f9fc;
    border-radius: 0.35rem;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  
  .card-set-item:hover {
    background-color: #e9ecef;
  }
  
  .card-set-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }
  
  .card-set-title {
    font-weight: 500;
  }
  
  .card-set-meta {
    display: flex;
    gap: 1rem;
    font-size: 0.8rem;
    color: #6c757d;
  }
  
  .card-set-progress {
    height: 0.5rem;
  }
  
  .progress {
    height: 0.5rem;
    background-color: #eaecf4;
    border-radius: 0.35rem;
  }
  
  .progress-bar {
    border-radius: 0.35rem;
  }
  
  .empty-state {
    background-color: #f8f9fc;
    border-radius: 0.35rem;
  }
  </style>
  