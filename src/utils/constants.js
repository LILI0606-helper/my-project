// 用户角色
export const USER_ROLES = {
    ADMIN: 'admin',
    TEACHER: 'teacher',
    STUDENT: 'student'
  }
  
  // 课程类型
  export const COURSE_TYPES = {
    PUBLIC: 'public',
    MAJOR: 'major',
    ELECTIVE: 'elective'
  }
  
  // 课程难度
  export const COURSE_LEVELS = {
    BEGINNER: 'beginner',
    INTERMEDIATE: 'intermediate',
    ADVANCED: 'advanced'
  }
  
  // 内容类型
  export const CONTENT_TYPES = {
    VIDEO: 'video',
    AUDIO: 'audio',
    DOCUMENT: 'document',
    IMAGE: 'image',
    QUIZ: 'quiz',
    ASSIGNMENT: 'assignment'
  }
  
  // 学习状态
  export const LEARNING_STATUS = {
    NOT_STARTED: 'not_started',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed'
  }
  
  // 审核状态
  export const REVIEW_STATUS = {
    PENDING: 'pending',
    APPROVED: 'approved',
    REJECTED: 'rejected'
  }
  
  // 通知类型
  export const NOTIFICATION_TYPES = {
    SYSTEM: 'system',
    COURSE: 'course',
    ASSIGNMENT: 'assignment',
    MESSAGE: 'message'
  }
  
  // 文件类型
  export const FILE_TYPES = {
    IMAGE: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'],
    VIDEO: ['mp4', 'webm', 'ogg', 'mov', 'avi', 'flv'],
    AUDIO: ['mp3', 'wav', 'ogg', 'aac', 'flac'],
    DOCUMENT: ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'txt'],
    ARCHIVE: ['zip', 'rar', '7z', 'tar', 'gz']
  }
  
  // API错误码
  export const API_ERROR_CODES = {
    SUCCESS: 0,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    VALIDATION_ERROR: 422,
    SERVER_ERROR: 500
  }
  
  // 分页默认值
  export const PAGINATION_DEFAULTS = {
    PAGE: 1,
    LIMIT: 10,
    MAX_LIMIT: 100
  }
  
  // 上传文件限制
  export const UPLOAD_LIMITS = {
    AVATAR: {
      MAX_SIZE: 2 * 1024 * 1024, // 2MB
      ALLOWED_TYPES: FILE_TYPES.IMAGE
    },
    COURSE_IMAGE: {
      MAX_SIZE: 5 * 1024 * 1024, // 5MB
      ALLOWED_TYPES: FILE_TYPES.IMAGE
    },
    VIDEO: {
      MAX_SIZE: 500 * 1024 * 1024, // 500MB
      ALLOWED_TYPES: FILE_TYPES.VIDEO
    },
    DOCUMENT: {
      MAX_SIZE: 20 * 1024 * 1024, // 20MB
      ALLOWED_TYPES: FILE_TYPES.DOCUMENT
    },
    AUDIO: {
      MAX_SIZE: 50 * 1024 * 1024, // 50MB
      ALLOWED_TYPES: FILE_TYPES.AUDIO
    }
  }
  
  // 日期格式
  export const DATE_FORMATS = {
    DATE: 'YYYY-MM-DD',
    TIME: 'HH:mm:ss',
    DATETIME: 'YYYY-MM-DD HH:mm:ss',
    DISPLAY_DATE: 'YYYY年MM月DD日',
    DISPLAY_DATETIME: 'YYYY年MM月DD日 HH:mm'
  }
  
  // 正则表达式
  export const REGEX = {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE: /^1[3-9]\d{9}$/,
    PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
    ID_CARD: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
    IP_ADDRESS: /^((2[0-4]\d|25[0-5]|[01]?\d\d?)\.){3}(2[0-4]\d|25[0-5]|[01]?\d\d?)$/,
    URL: /^https?:\/\/.+/,
    TIME: /^([01]\d|2[0-3]):([0-5]\d)$/
  }
  
  // 本地存储键名
  export const STORAGE_KEYS = {
    TOKEN: 'token',
    USER: 'user',
    THEME: 'theme',
    LANGUAGE: 'language',
    SETTINGS: 'settings'
  }
  
  // 事件名称
  export const EVENT_NAMES = {
    USER_LOGIN: 'user:login',
    USER_LOGOUT: 'user:logout',
    THEME_CHANGE: 'theme:change',
    LANGUAGE_CHANGE: 'language:change',
    NOTIFICATION: 'notification'
  }
  