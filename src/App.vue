<template>
    <div id="app">
      <Header v-if="isLoggedIn" />
      <div class="container-fluid">
        <div class="row">
          <Sidebar v-if="isLoggedIn" />
          <main role="main" class="col-md-9 ml-sm-auto col-lg-10 px-md-4">
            <router-view/>
          </main>
        </div>
      </div>
      <Footer v-if="isLoggedIn" />
    </div>
  </template>
  
  <script>
  import { mapGetters } from 'vuex'
  import Header from '@/components/common/Header.vue'
  import Footer from '@/components/common/Footer.vue'
  import Sidebar from '@/components/common/Sidebar.vue'
  
  export default {
    name: 'App',
    components: {
      Header,
      Footer,
      Sidebar
    },
    computed: {
      ...mapGetters('auth', ['isLoggedIn'])
    }
  }
  </script>
  
  <style>
  #app {
    font-family: 'Avenir', Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: #2c3e50;
    height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  main {
    padding-top: 20px;
    min-height: calc(100vh - 120px);
  }
  </style>
  