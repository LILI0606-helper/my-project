// 格式化日期
export function formatDate(date, format = 'YYYY-MM-DD') {
    if (!date) return ''
    
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    const seconds = String(d.getSeconds()).padStart(2, '0')
    
    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds)
  }
  
  // 格式化文件大小
  export function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes'
    
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }
  
  // 生成随机字符串
  export function generateRandomString(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    
    return result
  }
  
  // 防抖函数
  export function debounce(func, wait) {
    let timeout
    
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  }
  
  // 节流函数
  export function throttle(func, limit) {
    let inThrottle
    
    return function executedFunction(...args) {
      if (!inThrottle) {
        func(...args)
        inThrottle = true
        setTimeout(() => inThrottle = false, limit)
      }
    }
  }
  
  // 深拷贝
  export function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj
    
    if (obj instanceof Date) return new Date(obj.getTime())
    
    if (obj instanceof Array) return obj.map(item => deepClone(item))
    
    if (typeof obj === 'object') {
      const clonedObj = {}
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          clonedObj[key] = deepClone(obj[key])
        }
      }
      return clonedObj
    }
  }
  
  // 获取URL参数
  export function getUrlParams(url = window.location.href) {
    const params = {}
    const searchParams = new URL(url).searchParams
    
    for (const [key, value] of searchParams.entries()) {
      params[key] = value
    }
    
    return params
  }
  
  // 设置URL参数
  export function setUrlParams(params, url = window.location.href) {
    const urlObj = new URL(url)
    
    for (const key in params) {
      if (params.hasOwnProperty(key)) {
        if (params[key] === null || params[key] === undefined) {
          urlObj.searchParams.delete(key)
        } else {
          urlObj.searchParams.set(key, params[key])
        }
      }
    }
    
    return urlObj.toString()
  }
  
  // 计算两个日期之间的天数
  export function daysBetween(startDate, endDate) {
    const oneDay = 24 * 60 * 60 * 1000
    const firstDate = new Date(startDate)
    const secondDate = new Date(endDate)
    
    return Math.round(Math.abs((firstDate - secondDate) / oneDay))
  }
  
  // 验证邮箱格式
  export function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }
  
  // 验证手机号格式
  export function isValidPhone(phone) {
    const re = /^1[3-9]\d{9}$/
    return re.test(phone)
  }
  
  // 验证密码强度
  export function checkPasswordStrength(password) {
    let strength = 0
    
    if (password.length >= 8) strength += 1
    if (password.match(/[a-z]+/)) strength += 1
    if (password.match(/[A-Z]+/)) strength += 1
    if (password.match(/[0-9]+/)) strength += 1
    if (password.match(/[$@#&!]+/)) strength += 1
    
    return strength
  }
  
  // 生成颜色
  export function generateColor(str) {
    let hash = 0
    
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash)
    }
    
    let color = '#'
    
    for (let i = 0; i < 3; i++) {
      const value = (hash >> (i * 8)) & 0xFF
      color += ('00' + value.toString(16)).substr(-2)
    }
    
    return color
  }
  