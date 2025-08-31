const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8080,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        pathRewrite: {
          '^/api': ''
        }
      }
    }
  },
  css: {
    loaderOptions: {
      scss: {
        additionalData: `
          @import "@/assets/css/variables.scss";
        `
      }
    }
  },
  productionSourceMap: false,
  // 部署应用包时的基本URL
  publicPath: process.env.NODE_ENV === 'production' ? '/online-learning-platform/' : '/',
  // 输出文件目录
  outputDir: 'dist',
  // 静态资源目录
  assetsDir: 'static',
  // 生成的静态资源在它们的文件名中包含 hash 以更好地控制缓存
  filenameHashing: true,
  // 是否在保存的时候使用 `eslint-loader` 进行检查
  lintOnSave: process.env.NODE_ENV === 'development',
  // 是否使用包含运行时编译器的 Vue 构建版本
  runtimeCompiler: false,
  // 生产环境 sourceMap
  productionSourceMap: false,
  // 配置webpack
  configureWebpack: {
    // 提供全局变量
    resolve: {
      alias: {
        '@': require('path').resolve(__dirname, 'src')
      }
    },
    // 性能提示
    performance: {
      hints: process.env.NODE_ENV === 'production' ? 'warning' : false,
      maxEntrypointSize: 512000,
      maxAssetSize: 512000
    }
  },
  // 链式操作
  chainWebpack: config => {
    // 设置别名
    config.resolve.alias.set('@', require('path').resolve(__dirname, 'src'))
    
    // 压缩图片
    config.module
      .rule('images')
      .use('image-webpack-loader')
      .loader('image-webpack-loader')
      .options({
        bypassOnDebug: true
      })
      .end()
    
    // 生产环境配置
    if (process.env.NODE_ENV === 'production') {
      // 删除预加载
      config.plugins.delete('preload')
      config.plugins.delete('prefetch')
      
      // 压缩代码
      config.optimization.minimize(true)
      
      // 分割代码
      config.optimization.splitChunks({
        chunks: 'all',
        cacheGroups: {
          libs: {
            name: 'chunk-libs',
            test: /[\\/]node_modules[\\/]/,
            priority: 10,
            chunks: 'initial'
          },
          elementUI: {
            name: 'chunk-elementUI',
            priority: 20,
            test: /[\\/]node_modules[\\/]_?element-ui(.*)/
          },
          commons: {
            name: 'chunk-commons',
            test: resolve('src/components'),
            minChunks: 3,
            priority: 5,
            reuseExistingChunk: true
          }
        }
      })
    }
  }
})

