// 验证必填字段
export function required(value) {
    if (Array.isArray(value)) {
      return value.length > 0
    }
    return value !== undefined && value !== null && value !== ''
  }
  
  // 验证最小长度
  export function minLength(value, min) {
    if (!value) return true
    return value.length >= min
  }
  
  // 验证最大长度
  export function maxLength(value, max) {
    if (!value) return true
    return value.length <= max
  }
  
  // 验证邮箱格式
  export function email(value) {
    if (!value) return true
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(value)
  }
  
  // 验证手机号格式
  export function phone(value) {
    if (!value) return true
    const re = /^1[3-9]\d{9}$/
    return re.test(value)
  }
  
  // 验证密码格式
  export function password(value) {
    if (!value) return true
    // 至少8位，包含大小写字母和数字
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/
    return re.test(value)
  }
  
  // 验证数字
  export function numeric(value) {
    if (!value) return true
    return !isNaN(parseFloat(value)) && isFinite(value)
  }
  
  // 验证整数
  export function integer(value) {
    if (!value) return true
    return Number.isInteger(Number(value))
  }
  
  // 验证最小值
  export function minValue(value, min) {
    if (!value) return true
    return Number(value) >= min
  }
  
  // 验证最大值
  export function maxValue(value, max) {
    if (!value) return true
    return Number(value) <= max
  }
  
  // 验证URL格式
  export function url(value) {
    if (!value) return true
    try {
      new URL(value)
      return true
    } catch (e) {
      return false
    }
  }
  
  // 验证日期格式
  export function date(value) {
    if (!value) return true
    return !isNaN(Date.parse(value))
  }
  
  // 验证时间格式
  export function time(value) {
    if (!value) return true
    const re = /^([01]\d|2[0-3]):([0-5]\d)$/
    return re.test(value)
  }
  
  // 验证身份证号
  export function idCard(value) {
    if (!value) return true
    const re = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
    return re.test(value)
  }
  
  // 验证IP地址
  export function ipAddress(value) {
    if (!value) return true
    const re = /^((2[0-4]\d|25[0-5]|[01]?\d\d?)\.){3}(2[0-4]\d|25[0-5]|[01]?\d\d?)$/
    return re.test(value)
  }
  
  // 验证端口号
  export function port(value) {
    if (!value) return true
    const port = Number(value)
    return Number.isInteger(port) && port >= 0 && port <= 65535
  }
  
  // 验证文件扩展名
  export function fileExtension(value, extensions) {
    if (!value) return true
    const ext = value.split('.').pop().toLowerCase()
    return extensions.includes(ext)
  }
  
  // 验证文件大小
  export function fileSize(value, maxSize) {
    if (!value) return true
    return value.size <= maxSize
  }
  
  // 验证图片尺寸
  export function imageSize(file, { minWidth, minHeight, maxWidth, maxHeight }) {
    return new Promise((resolve) => {
      if (!file) {
        resolve(true)
        return
      }
      
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          const width = img.width
          const height = img.height
          
          let valid = true
          
          if (minWidth && width < minWidth) valid = false
          if (minHeight && height < minHeight) valid = false
          if (maxWidth && width > maxWidth) valid = false
          if (maxHeight && height > maxHeight) valid = false
          
          resolve(valid)
        }
        img.src = e.target.result
      }
      reader.readAsDataURL(file)
    })
  }
  
  // 组合验证器
  export function composeValidators(...validators) {
    return (value, allValues) => 
      validators.reduce((error, validator) => 
        error || validator(value, allValues), undefined)
  }
  