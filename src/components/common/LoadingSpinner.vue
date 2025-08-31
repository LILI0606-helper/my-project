<template>
    <div class="loading-spinner" :class="{ 'full-screen': fullScreen }">
      <div class="spinner-container">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">加载中...</span>
        </div>
        <div class="spinner-text mt-2" v-if="text">{{ text }}</div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'LoadingSpinner',
    props: {
      text: {
        type: String,
        default: '加载中...'
      },
      fullScreen: {
        type: Boolean,
        default: false
      }
    }
  }
  </script>
  
  <style scoped>
  .loading-spinner {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
  }
  
  .loading-spinner.full-screen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 0.8);
    z-index: 9999;
  }
  
  .spinner-container {
    text-align: center;
  }
  
  .spinner-text {
    color: #6c757d;
    font-size: 0.9rem;
  }
  </style>
  