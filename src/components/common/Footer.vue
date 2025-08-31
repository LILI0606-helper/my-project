<template>
    <footer class="sticky-footer bg-white">
      <div class="container my-auto">
        <div class="copyright text-center my-auto">
          <span>Copyright &copy; 在线学习平台 {{ currentYear }}</span>
        </div>
        <div class="footer-links text-center mt-2">
          <a href="/about" class="text-decoration-none me-3">关于我们</a>
          <a href="/contact" class="text-decoration-none me-3">联系我们</a>
          <a href="/privacy" class="text-decoration-none me-3">隐私政策</a>
          <a href="/terms" class="text-decoration-none">服务条款</a>
        </div>
        <div class="social-links text-center mt-3">
          <a href="#" class="text-decoration-none me-2"><i class="bi bi-wechat"></i></a>
          <a href="#" class="text-decoration-none me-2"><i class="bi bi-tencent-qq"></i></a>
          <a href="#" class="text-decoration-none me-2"><i class="bi bi-sina-weibo"></i></a>
          <a href="#" class="text-decoration-none"><i class="bi bi-github"></i></a>
        </div>
      </div>
    </footer>
  </template>
  
  <script>
  export default {
    name: 'Footer',
    computed: {
      currentYear() {
        return new Date().getFullYear()
      }
    }
  }
  </script>
  
  <style scoped>
  .sticky-footer {
    padding: 1rem 0;
    flex-shrink: none;
    background-color: #f8f9fc;
  }
  
  .footer-links a {
    color: #6c757d;
    font-size: 0.9rem;
  }
  
  .footer-links a:hover {
    color: #4e73df;
  }
  
  .social-links a {
    color: #6c757d;
    font-size: 1.2rem;
    margin: 0 0.25rem;
  }
  
  .social-links a:hover {
    color: #4e73df;
  }
  </style>
  